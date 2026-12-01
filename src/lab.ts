// Probe routes for measuring the free plan's limits. Every route needs the
// LAB_TOKEN bearer token; without the secret they all answer 404. Each route
// catches its own errors and reports how far it got, so a platform error
// (1102, 1027) is the only thing that can replace this JSON.
import { checkBookmarks } from "./cron";
import { unfurl } from "./app";
import { Tally, errorInfo, intParam, json } from "./util";

// Deterministic integer work that the JIT cannot skip: xorshift + multiply.
export function burn(units: number): number {
  let x = 0x9e3779b9 | 0;
  for (let i = 0; i < units * 100_000; i++) {
    x ^= x << 13;
    x ^= x >>> 17;
    x ^= x << 5;
    x = Math.imul(x, 0x5bd1e995);
  }
  return x >>> 0;
}

type Kind = "fetch" | "d1" | "d1batch" | "kv" | "kvbulk" | "cache";
const KINDS: Kind[] = ["fetch", "d1", "d1batch", "kv", "kvbulk", "cache"];

function parsePlan(raw: string | null): [Kind, number][] {
  if (!raw) throw new RangeError("plan is required, e.g. plan=fetch:50");
  return raw.split(",").map((part) => {
    const [k, n] = part.split(":");
    if (!KINDS.includes(k as Kind) || !/^\d{1,5}$/.test(n ?? "")) throw new RangeError(`bad plan part ${part}`);
    return [k as Kind, Math.min(Number(n), 5000)];
  });
}

async function subrequests(url: URL, env: Env, tally: Tally): Promise<Record<string, unknown>> {
  const plan = parsePlan(url.searchParams.get("plan"));
  const redirects = intParam(url, "redirects", 0, 10);
  const target = redirects ? `${env.PROBE_TARGET}/redirect/${redirects}` : `${env.PROBE_TARGET}/ok`;
  const done: Record<string, number> = {};
  let op = 0;
  for (const [kind, n] of plan) {
    done[kind] = 0;
    for (let i = 0; i < n; i++) {
      try {
        if (kind === "fetch") {
          const r = await fetch(`${target}?i=${op}`);
          await r.body?.cancel();
        } else if (kind === "d1") {
          tally.add((await env.DB.prepare("SELECT 1").all()).meta);
        } else if (kind === "d1batch") {
          // One batch of 100 statements: one query against the limit.
          const s = env.DB.prepare("SELECT 1");
          for (const r of await env.DB.batch(Array.from({ length: 100 }, () => s))) tally.add(r.meta);
        } else if (kind === "kv") {
          await env.CACHE.get(`sr:${op}`);
        } else if (kind === "kvbulk") {
          // One bulk read of 100 keys.
          await env.CACHE.get(Array.from({ length: 100 }, (_, j) => `sr:${op}:${j}`));
        } else {
          await caches.default.match(`https://probe.invalid/${op}`);
        }
        done[kind]++;
        op++;
      } catch (e) {
        return { completed: op, done, failedAt: { kind, index: i, op }, error: errorInfo(e) };
      }
    }
  }
  return { completed: op, done, failedAt: null, error: null };
}

async function d1Write(url: URL, env: Env, tally: Tally): Promise<Record<string, unknown>> {
  const rows = intParam(url, "rows", 1000, 50_000);
  const table = url.searchParams.get("table") === "lab_indexed" ? "lab_indexed" : "lab_rows";
  // One statement writes `rows` rows, generated inside SQLite.
  const r = await env.DB.prepare(
    `INSERT INTO ${table} (v) WITH RECURSIVE c(x) AS (SELECT 1 UNION ALL SELECT x + 1 FROM c WHERE x < ?) SELECT abs(random()) % 1000000 FROM c`,
  )
    .bind(rows)
    .run();
  tally.add(r.meta);
  return { table, rows, meta: r.meta };
}

async function d1Scan(url: URL, env: Env, tally: Tally): Promise<Record<string, unknown>> {
  const times = intParam(url, "times", 1, 500);
  const table = url.searchParams.get("table") === "lab_indexed" ? "lab_indexed" : "lab_rows";
  // sum(v) forces a full scan. A batch counts as one query against the
  // per-invocation limit, so one request can scan many times.
  const s = env.DB.prepare(`SELECT count(*) AS n, sum(v) AS s FROM ${table}`);
  const rs = await env.DB.batch(Array.from({ length: times }, () => s));
  for (const r of rs) tally.add(r.meta);
  return { table, times, rowsPerScan: rs[0]?.meta.rows_read ?? null, n: (rs[0]?.results[0] as { n?: number })?.n ?? null };
}

async function d1Virtual(url: URL, env: Env, tally: Tally): Promise<Record<string, unknown>> {
  const rows = intParam(url, "rows", 1000, 1_000_000);
  const r = await env.DB.prepare("WITH RECURSIVE c(x) AS (SELECT 1 UNION ALL SELECT x + 1 FROM c WHERE x < ?) SELECT count(*) AS n FROM c")
    .bind(rows)
    .all();
  tally.add(r.meta);
  return { rows, meta: r.meta };
}

async function d1Blob(url: URL, env: Env, tally: Tally): Promise<Record<string, unknown>> {
  const count = intParam(url, "count", 1, 20);
  const bytes = intParam(url, "bytes", 1_000_000, 1_900_000);
  const s = env.DB_STORAGE.prepare("INSERT INTO blobs (b) VALUES (randomblob(?))").bind(bytes);
  const rs = await env.DB_STORAGE.batch(Array.from({ length: count }, () => s));
  for (const r of rs) tally.add(r.meta);
  return { count, bytes, sizeAfter: rs[rs.length - 1]?.meta.size_after ?? null };
}

async function storageCheck(env: Env, tally: Tally): Promise<Record<string, unknown>> {
  const out: Record<string, unknown> = {};
  const step = async (name: string, f: () => Promise<D1Result>) => {
    try {
      const r = await f();
      tally.add(r.meta);
      out[name] = { ok: true, sizeAfter: r.meta.size_after, results: r.results?.slice(0, 1) };
    } catch (e) {
      out[name] = { ok: false, error: errorInfo(e) };
    }
  };
  await step("select", () => env.DB_STORAGE.prepare("SELECT count(*) AS n FROM blobs").all());
  await step("insertSmall", () => env.DB_STORAGE.prepare("INSERT INTO blobs (b) VALUES (x'00')").run());
  await step("deleteOne", () => env.DB_STORAGE.prepare("DELETE FROM blobs WHERE id = (SELECT max(id) FROM blobs)").run());
  return out;
}

async function kvOps(url: URL, env: Env, op: string): Promise<Record<string, unknown>> {
  const n = intParam(url, "n", 1, 1000);
  const prefix = (url.searchParams.get("prefix") ?? "k").replace(/[^a-z0-9-]/g, "").slice(0, 20) || "k";
  const bulk = url.searchParams.get("bulk") === "1";
  let completed = 0;
  let keys = 0;
  try {
    for (let i = 0; i < n; i++) {
      if (op === "write") {
        await env.CACHE.put(`${prefix}:${i}`, "v");
        keys++;
      } else if (op === "same-key") {
        await env.CACHE.put(`${prefix}:same`, String(i));
        keys++;
      } else if (op === "list") {
        await env.CACHE.list({ prefix: `${prefix}:`, limit: 10 });
      } else if (bulk) {
        // One bulk call reads up to 100 keys.
        const batch = Array.from({ length: 100 }, (_, j) => `${prefix}:${(i * 100 + j) % 1000}`);
        await env.CACHE.get(batch);
        keys += batch.length;
      } else {
        await env.CACHE.get(`${prefix}:${i % 1000}`);
        keys++;
      }
      completed++;
    }
    return { op, bulk, n, completed, keys, error: null };
  } catch (e) {
    return { op, bulk, n, completed, keys, error: errorInfo(e) };
  }
}

export async function handleLab(request: Request, env: Env, url: URL, tally: Tally): Promise<Response> {
  const route = url.pathname.slice("/lab/".length);
  // The probe id ties this invocation to its line in `wrangler tail`.
  console.log(`probe pid=${url.searchParams.get("pid") ?? "-"} route=${route}`);
  let out: Record<string, unknown>;
  try {
    switch (route) {
      case "cpu": {
        const units = intParam(url, "units", 1, 100_000);
        out = { units, checksum: burn(units) };
        break;
      }
      case "pbkdf2": {
        // workerd refuses more than 100,000 iterations.
        const iterations = intParam(url, "iterations", 10_000, 100_000);
        const key = await crypto.subtle.importKey("raw", new TextEncoder().encode("correct horse battery staple"), "PBKDF2", false, ["deriveBits"]);
        const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: new Uint8Array(16), iterations }, key, 256);
        out = { iterations, first: new Uint8Array(bits)[0] };
        break;
      }
      case "wait": {
        const ms = intParam(url, "ms", 1000, 30_000);
        await new Promise((r) => setTimeout(r, ms));
        out = { ms };
        break;
      }
      case "memory": {
        const mb = intParam(url, "mb", 16, 512);
        const chunks: Uint8Array[] = [];
        for (let i = 0; i < mb; i++) chunks.push(new Uint8Array(1 << 20).fill(i & 255));
        out = { mb, sample: chunks.reduce((s, c) => s + c[1000], 0) };
        break;
      }
      case "unfurl": {
        const kb = intParam(url, "kb", 50, 20_000);
        out = { kb, ...(await unfurl(`${env.PROBE_TARGET}/page?kb=${kb}`)) };
        break;
      }
      case "subrequests":
        out = await subrequests(url, env, tally);
        break;
      case "d1/write":
        out = await d1Write(url, env, tally);
        break;
      case "d1/scan":
        out = await d1Scan(url, env, tally);
        break;
      case "d1/virtual":
        out = await d1Virtual(url, env, tally);
        break;
      case "d1/blob":
        out = await d1Blob(url, env, tally);
        break;
      case "d1/storage-check":
        out = await storageCheck(env, tally);
        break;
      case "kv/write":
      case "kv/read":
      case "kv/same-key":
      case "kv/list":
        out = await kvOps(url, env, route.slice(3));
        break;
      case "cron": {
        // Runs the cron job's work inside a fetch, and stores the override
        // for the next scheduled run.
        const batch = intParam(url, "batch", Number(env.CHECK_BATCH), 200);
        const units = intParam(url, "units", 0, 100_000);
        if (url.searchParams.get("store") === "1") await env.CACHE.put("lab:cron", JSON.stringify({ batch, units }));
        out = await checkBookmarks(env, { batch, units });
        break;
      }
      default:
        return json({ error: "not found" }, { status: 404 });
    }
  } catch (e) {
    out = { error: errorInfo(e) };
  }
  return json({ ok: !("error" in out) || out.error === null, route, ...out, d1: { queries: tally.queries, rowsRead: tally.rowsRead, rowsWritten: tally.rowsWritten } });
}
