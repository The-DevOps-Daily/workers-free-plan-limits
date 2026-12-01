#!/usr/bin/env node
// Deploys a second Worker with N Cron Triggers to find the per-account
// limit (5 on Free). The Shelf Worker already has one, so --counts 4,5 makes
// the account total 5, then 6. Deletes the probe Worker at the end.
//   node scripts/probe-cron.mjs --counts 4,5             # local: config check only
//   node scripts/probe-cron.mjs --counts 4,5 --deploy    # cloud
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { ROOT, args, openRun, redactHost } from "./lib.mjs";
import { requireCloudEnv, wrangler } from "./wrangler.mjs";

const o = args({ counts: "4,5", "app-crons": 1, deploy: false });
const mode = o.deploy ? "cloud" : "local";
if (o.deploy) {
  requireCloudEnv();
  await import("./lib.mjs").then((m) => m.config());
}
// Account ids and workers.dev hosts stay out of the results.
const redact = (s) => redactHost(s).replace(/accounts\/[0-9a-f]{32}/g, "accounts/<account>");
const run = openRun("cron", mode, o);
const build = join(ROOT, "probes", "cron", "build");
mkdirSync(build, { recursive: true });
const name = "wfpl-cron-probe";
const results = [];
for (const n of o.counts.split(",").map(Number)) {
  // Distinct hourly expressions: minute 1, 2, ... of every hour.
  const crons = Array.from({ length: n }, (_, i) => `${i + 1} * * * *`);
  const cfgPath = join(build, "wrangler.jsonc");
  writeFileSync(cfgPath, JSON.stringify({ name, main: "../src/index.js", compatibility_date: "2026-11-15", workers_dev: true, triggers: { crons } }, null, 2));
  const r = o.deploy ? wrangler(["deploy", "-c", cfgPath]) : wrangler(["deploy", "--dry-run", "--outdir", join(build, "out"), "-c", cfgPath]);
  const out = r.stdout + r.stderr;
  const rec = { probe_worker_crons: n, account_total: n + o["app-crons"], code: r.code, error_code: out.match(/\[code: (\d+)\]/)?.[1] ?? null, output_tail: redact(out.slice(-1200)) };
  run.write("deploy", rec);
  results.push({ probe_worker_crons: n, account_total: rec.account_total, code: r.code, error_code: rec.error_code });
  console.log(JSON.stringify(results.at(-1)));
}
if (o.deploy) run.write("cleanup", { deleted: wrangler(["delete", "--name", name, "--force"]).code === 0 });
run.end({ results });
