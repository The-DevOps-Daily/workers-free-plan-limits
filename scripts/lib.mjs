// Shared helpers for the probe scripts: config, run files, HTTP calls.
import { createHash, randomBytes } from "node:crypto";
import { closeSync, existsSync, mkdirSync, openSync, readFileSync, readdirSync, statSync, unlinkSync, writeSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
export const SCHEMA = "wfpl-result/1";
export const LIMITS = JSON.parse(readFileSync(join(ROOT, "limits.json"), "utf8"));
export const limit = (id) => LIMITS.limits.find((l) => l.id === id)?.value;

export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// A hash of everything that decides what a run does. Each record carries it,
// and the summarizer refuses to mix runs made with different code.
export function codeHash() {
  const files = [];
  const walk = (d) => {
    for (const name of readdirSync(d)) {
      const p = join(d, name);
      if (name === "node_modules" || name === "build" || name === "padding.js") continue;
      if (statSync(p).isDirectory()) walk(p);
      else files.push(p);
    }
  };
  for (const d of ["src", "scripts", "migrations", "migrations-storage", "probes"]) if (existsSync(join(ROOT, d))) walk(join(ROOT, d));
  for (const f of ["wrangler.jsonc", "package.json", "package-lock.json", "limits.json"]) if (existsSync(join(ROOT, f))) files.push(join(ROOT, f));
  const h = createHash("sha256");
  for (const f of files.sort()) h.update(relative(ROOT, f)).update("\0").update(readFileSync(f)).update("\0");
  return h.digest("hex").slice(0, 16);
}

export function config() {
  const base = (process.env.BASE_URL ?? "http://127.0.0.1:8811").replace(/\/$/, "");
  const host = new URL(base).hostname;
  const mode = host === "127.0.0.1" || host === "localhost" ? "local" : "cloud";
  const labToken = process.env.LAB_TOKEN ?? (mode === "local" ? devVar("LAB_TOKEN") : undefined);
  const apiToken = process.env.API_TOKEN ?? (mode === "local" ? devVar("API_TOKEN") : undefined);
  if (!labToken) throw new Error("set LAB_TOKEN (the Worker's lab secret)");
  if (mode === "cloud") assertPreflight();
  return { base, mode, labToken, apiToken };
}

function devVar(name) {
  const f = join(ROOT, ".dev.vars");
  if (!existsSync(f)) return undefined;
  const m = readFileSync(f, "utf8").match(new RegExp(`^${name}=(.*)$`, "m"));
  return m?.[1].trim();
}

// Cloud runs need a fresh preflight: the account was checked to hold only
// this project's resources, because the probes use up account-wide limits.
function assertPreflight() {
  const f = join(ROOT, "results", "cloud", "preflight.json");
  if (!existsSync(f)) throw new Error("run scripts/preflight.mjs first: cloud probes use up account-wide daily limits");
  const p = JSON.parse(readFileSync(f, "utf8"));
  const age = Date.now() - Date.parse(p.checked_at);
  if (!(age < 12 * 3600_000)) throw new Error("preflight is older than 12 hours; run scripts/preflight.mjs again");
  if (!p.ok) throw new Error("the last preflight failed; see results/cloud/preflight.json");
}

export function utcDay(d = new Date()) {
  return d.toISOString().slice(0, 10);
}

// One JSONL file per run, under results/<mode>/<UTC day>/. A lock file keeps
// a second process from writing the same probe's results at the same time.
export function openRun(probe, mode, params) {
  const runId = `${new Date().toISOString().replace(/[-:]/g, "").slice(0, 15)}Z-${randomBytes(3).toString("hex")}`;
  const dir = join(ROOT, "results", mode, utcDay());
  mkdirSync(dir, { recursive: true });
  const lockPath = join(dir, `${probe}.lock`);
  let lockFd;
  try {
    lockFd = openSync(lockPath, "wx");
  } catch {
    throw new Error(`${lockPath} exists: another ${probe} run is writing here (delete it if that run is dead)`);
  }
  const release = () => {
    try {
      closeSync(lockFd);
      unlinkSync(lockPath);
    } catch {}
  };
  process.on("exit", release);
  process.on("SIGINT", () => process.exit(130));
  const file = join(dir, `${probe}-${runId}.jsonl`);
  const fd = openSync(file, "a");
  const hash = codeHash();
  let seq = 0;
  const write = (type, data = {}) => {
    const rec = { schema: SCHEMA, type, run_id: runId, probe, mode, code_hash: hash, seq: seq++, ts: new Date().toISOString(), ...data };
    writeSync(fd, JSON.stringify(rec) + "\n");
    return rec;
  };
  write("run_start", { params, limits_verified_on: LIMITS.verified_on, node: process.version });
  return {
    runId,
    file,
    write,
    end(summary) {
      write("run_end", { summary });
      closeSync(fd);
      release();
      console.log(`wrote ${relative(ROOT, file)}`);
    },
  };
}

// Plain-text clients get "error code: 1102"; browser-like clients get an HTML
// page with <span class="cf-error-code">1102</span>.
const CF_ERROR = /error code: (\d{4})|cf-error-code">(\d{4})<|Error (\d{4})/i;
// Results are published: keep the workers.dev host and the account id out.
export const redactHost = (s) => {
  if (typeof s !== "string") return s;
  let out = s.replace(/[a-z0-9-]+\.[a-z0-9-]+\.workers\.dev/gi, "<worker>.<subdomain>.workers.dev");
  const id = process.env.CLOUDFLARE_ACCOUNT_ID;
  if (id) out = out.split(id).join("<account>");
  return out;
};

// One HTTP call. Platform errors (1027, 1102, ...) come back as Cloudflare
// pages, not as this Worker's JSON, so they are parsed from the body.
export async function call(cfg, path, { method = "GET", body, lab = true, api = false, pid, timeoutMs = 60_000 } = {}) {
  const url = new URL(cfg.base + path);
  if (pid) url.searchParams.set("pid", pid);
  const headers = { "user-agent": "wfpl-probe/1.0" };
  if (lab) headers.authorization = `Bearer ${cfg.labToken}`;
  if (api) headers.authorization = `Bearer ${cfg.apiToken}`;
  if (body !== undefined) headers["content-type"] = "application/json";
  const t0 = performance.now();
  try {
    const res = await fetch(url, { method, headers, body: body === undefined ? undefined : JSON.stringify(body), signal: AbortSignal.timeout(timeoutMs) });
    const text = await res.text();
    const ms = Math.round(performance.now() - t0);
    let json = null;
    try {
      json = JSON.parse(text);
    } catch {}
    const m = json ? null : text.match(CF_ERROR);
    return {
      status: res.status,
      ms,
      ray: res.headers.get("cf-ray"),
      cf_error: m ? Number(m[1] ?? m[2] ?? m[3]) : null,
      cf_title: json ? null : redactHost(text.match(/<title>([^<]*)<\/title>/)?.[1] ?? null),
      d1: res.headers.has("x-d1-rows-read")
        ? { queries: Number(res.headers.get("x-d1-queries")), rows_read: Number(res.headers.get("x-d1-rows-read")), rows_written: Number(res.headers.get("x-d1-rows-written")) }
        : null,
      json,
      body_head: json ? null : redactHost(text.slice(0, 300)),
    };
  } catch (e) {
    return { status: 0, ms: Math.round(performance.now() - t0), ray: null, cf_error: null, d1: null, json: null, body_head: null, client_error: String(e?.cause?.code ?? e?.name ?? e) };
  }
}

export function pid(prefix) {
  return `${prefix}-${randomBytes(4).toString("hex")}`;
}

export function args(spec) {
  // --key value / --flag, nothing fancier.
  const out = { ...spec };
  const a = process.argv.slice(2);
  for (let i = 0; i < a.length; i++) {
    if (!a[i].startsWith("--")) throw new Error(`unexpected argument ${a[i]}`);
    const key = a[i].slice(2);
    if (!(key in spec)) throw new Error(`unknown option --${key}; known: ${Object.keys(spec).join(", ")}`);
    if (typeof spec[key] === "boolean") out[key] = true;
    else {
      const v = a[++i];
      out[key] = typeof spec[key] === "number" ? Number(v) : v;
    }
  }
  return out;
}

export function outcome(r) {
  if (r.client_error) return `client:${r.client_error}`;
  if (r.cf_error) return `cf${r.cf_error}`;
  if (r.json && r.json.ok === false) return "app_error";
  return `http${r.status}`;
}
