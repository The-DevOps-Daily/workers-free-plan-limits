#!/usr/bin/env node
// Builds a Worker that is mostly one random (incompressible) string of
// --mib MiB, records the size wrangler reports, and with --deploy uploads it
// to see where Cloudflare refuses it and how startup time grows.
//   node scripts/probe-size.mjs --mib 1,16,32,63,65             # local build only
//   node scripts/probe-size.mjs --mib 1,16,32,63,65 --deploy    # cloud; deletes each Worker after
//   add --sourcemaps off (or on) to set upload_source_maps instead of wrangler's default
import { randomBytes } from "node:crypto";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { ROOT, args, openRun, redactHost } from "./lib.mjs";
import { requireCloudEnv, wrangler } from "./wrangler.mjs";

const o = args({ mib: "1,16,32,63,65", deploy: false, sourcemaps: "default" });
const mode = o.deploy ? "cloud" : "local";
if (o.deploy) {
  requireCloudEnv();
  await import("./lib.mjs").then((m) => m.config()); // preflight check
}
// Account ids and workers.dev hosts stay out of the results.
const redact = (s) => redactHost(s).replace(/accounts\/[0-9a-f]{32}/g, "accounts/<account>");
const run = openRun("size", mode, o);
const build = join(ROOT, "probes", "size", "build");
mkdirSync(build, { recursive: true });
const results = [];

for (const mib of o.mib.split(",").map(Number)) {
  // base64 of random bytes: 4 characters per 3 bytes, none of it compressible.
  const chars = Math.round(mib * 1024 * 1024) - 64;
  const pad = randomBytes(Math.ceil((chars * 3) / 4)).toString("base64").slice(0, chars);
  writeFileSync(join(ROOT, "probes", "size", "src", "padding.js"), `export const PAD = "${pad}";\n`);
  const name = `wfpl-size-${String(mib).replace(".", "-")}`;
  const cfgPath = join(build, "wrangler.jsonc");
  // --sourcemaps default|on|off: leave wrangler's default, or set upload_source_maps.
  const conf = { name, main: "../src/index.js", compatibility_date: "2026-11-15", workers_dev: true };
  if (o.sourcemaps !== "default") conf.upload_source_maps = o.sourcemaps === "on";
  writeFileSync(cfgPath, JSON.stringify(conf, null, 2));

  const dry = wrangler(["deploy", "--dry-run", "--outdir", join(build, "out"), "-c", cfgPath]);
  const m = (dry.stdout + dry.stderr).match(/Total Upload: ([\d.]+ \w+) \/ gzip: ([\d.]+ \w+)/);
  const rec = { mib, name, sourcemaps: o.sourcemaps, dry_run: { code: dry.code, total_upload: m?.[1] ?? null, gzip: m?.[2] ?? null } };
  if (o.deploy) {
    const dep = wrangler(["deploy", "-c", cfgPath], { timeoutMs: 600_000 });
    const out = dep.stdout + dep.stderr;
    rec.deploy = {
      code: dep.code,
      ms: dep.ms,
      startup_time_ms: Number(out.match(/startup[_ ]time[_ ]ms\D*(\d+)/i)?.[1] ?? NaN) || null,
      error_code: out.match(/\[code: (\d+)\]/)?.[1] ?? null,
      output_tail: redact(out.slice(-1500)),
    };
    if (dep.code === 0) {
      const url = out.match(/https:\/\/\S+\.workers\.dev/)?.[0];
      if (url) {
        // A new workers.dev Worker can answer 404 for a few seconds after
        // the deploy, so retry for up to a minute before recording.
        let r;
        for (let t = 0; t < 20; t++) {
          r = await fetch(url).catch((e) => ({ status: 0, text: async () => String(e) }));
          if (r.status !== 404) break;
          await new Promise((res) => setTimeout(res, 3000));
        }
        rec.deploy.first_request = { status: r.status, body: redact((await r.text()).slice(0, 100)) };
      }
      const del = wrangler(["delete", "--name", name, "--force"]);
      rec.deploy.deleted = del.code === 0;
    }
  }
  run.write("build", rec);
  results.push(rec);
  console.log(JSON.stringify({ mib, dry: rec.dry_run, deploy: rec.deploy && { code: rec.deploy.code, startup: rec.deploy.startup_time_ms, error: rec.deploy.error_code } }));
}
writeFileSync(join(ROOT, "probes", "size", "src", "padding.js"), 'export const PAD = "";\n');
run.end({ results: results.map((r) => ({ mib: r.mib, sourcemaps: r.sourcemaps, total_upload: r.dry_run.total_upload, deploy_code: r.deploy?.code ?? null, startup_time_ms: r.deploy?.startup_time_ms ?? null, error_code: r.deploy?.error_code ?? null })) });
