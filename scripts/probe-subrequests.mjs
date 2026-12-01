#!/usr/bin/env node
// Finds where each per-invocation limit actually stops a Worker: fetch()
// subrequests (50 on Free), D1 queries (50), KV operations (1,000), Cache API
// calls (50), redirects inside a fetch, and whether D1 queries share the
// fetch() budget. Each plan runs --reps times.
//   TARGET_URL=http://<vm>.sslip.io node scripts/probe-subrequests.mjs
// TARGET_URL is the same server as the Worker's PROBE_TARGET; its /hits
// counter checks that the fetches the Worker reports really arrived.
import { args, call, config, openRun, outcome, pid, sleep } from "./lib.mjs";

const DEFAULT_PLANS = [
  "fetch:49", "fetch:50", "fetch:51", "fetch:60",
  "d1:49", "d1:50", "d1:51",
  "d1batch:20",
  "fetch:40,d1:20", "d1:40,fetch:20",
  "kv:999", "kv:1000", "kv:1001",
  "kvbulk:60",
  "cache:49", "cache:50", "cache:51",
  "fetch:25@1", "fetch:26@1", "fetch:5@9",
].join(";");
const o = args({ plans: DEFAULT_PLANS, reps: 3, "gap-ms": 500 });
const cfg = config();
const target = process.env.TARGET_URL ?? "http://127.0.0.1:8812";
const run = openRun("subrequests", cfg.mode, { ...o, target_set: Boolean(process.env.TARGET_URL) });

async function hits() {
  try {
    return (await (await fetch(`${target}/hits`)).json()).hits;
  } catch {
    return null;
  }
}

const summary = {};
for (const spec of o.plans.split(";")) {
  // "fetch:25@1" means 25 fetches that each follow 1 redirect.
  const [plan, redirects = "0"] = spec.split("@");
  for (let i = 0; i < o.reps; i++) {
    const before = await hits();
    const id = pid("sub");
    const r = await call(cfg, `/lab/subrequests?plan=${plan}&redirects=${redirects}`, { pid: id });
    const after = await hits();
    const rec = {
      spec, i, pid: id, outcome: outcome(r),
      completed: r.json?.completed ?? null,
      failed_at: r.json?.failedAt ?? null,
      error: r.json?.error ?? null,
      target_hits: before === null || after === null ? null : after - before,
      http: { status: r.status, ms: r.ms, ray: r.ray, cf_error: r.cf_error, cf_title: r.cf_title, body_head: r.body_head },
    };
    run.write("request", rec);
    summary[spec] ??= [];
    summary[spec].push({ completed: rec.completed, error: rec.error?.message ?? null, target_hits: rec.target_hits, outcome: rec.outcome });
    await sleep(o["gap-ms"]);
  }
  console.log(spec, JSON.stringify(summary[spec][0]));
}
run.end({ summary });
