#!/usr/bin/env node
// Sends requests until the free plan's 100,000-a-day limit kicks in, keeps
// going for --after-seconds to see what a visitor gets, and records which
// response came back when. It does not log every request: it logs one
// bucket per second plus the first --keep responses of each new outcome.
//
//   BASE_URL=https://wfpl-shelf.<sub>.workers.dev node scripts/probe-requests-daily.mjs --rps 250
// While over the limit, it also checks --also paths and OTHER_URLS (another
// Worker on the same account, a static asset), comma separated.
// Watch the reset at 00:00 UTC with a slow probe:
//   node scripts/probe-requests-daily.mjs --watch --interval 10 --duration 1200
import { args, call, config, limit, openRun, outcome, sleep } from "./lib.mjs";

const o = args({ path: "/healthz", rps: 200, concurrency: 32, max: 0, "after-seconds": 120, keep: 20, also: "/api/bookmarks,/lab/cpu?units=1", watch: false, interval: 10, duration: 1200 });
const cfg = config();
const run = openRun(o.watch ? "requests-watch" : "requests-daily", cfg.mode, o);
const cap = limit("requests_per_day");
const max = o.max || Math.round(cap * 1.2);

if (o.watch) {
  const end = Date.now() + o.duration * 1000;
  let last = null;
  while (Date.now() < end) {
    const r = await call(cfg, o.path, { lab: false });
    const out = outcome(r);
    if (out !== last) console.log(new Date().toISOString(), out);
    run.write("watch", { outcome: out, changed: out !== last, http: { status: r.status, ms: r.ms, ray: r.ray, cf_error: r.cf_error } });
    last = out;
    await sleep(o.interval * 1000);
  }
  run.end({});
  process.exit(0);
}

let sent = 0;
let done = 0;
let firstLimited = null;
const totals = {};
const kept = {};
let bucket = { sec: Math.floor(Date.now() / 1000), counts: {} };
const flush = () => {
  run.write("bucket", { sec: bucket.sec, counts: bucket.counts });
  bucket = { sec: Math.floor(Date.now() / 1000), counts: {} };
};
const interval = 1000 / o.rps;
const t0 = Date.now();
let stopAt = Infinity;

async function worker() {
  while (sent < max && Date.now() < stopAt) {
    const n = sent++;
    // Pace to --rps across all workers.
    const due = t0 + n * interval;
    if (due > Date.now()) await sleep(due - Date.now());
    const r = await call(cfg, o.path, { lab: false, timeoutMs: 30_000 });
    done++;
    const out = outcome(r);
    const sec = Math.floor(Date.now() / 1000);
    if (sec !== bucket.sec) flush();
    bucket.counts[out] = (bucket.counts[out] ?? 0) + 1;
    totals[out] = (totals[out] ?? 0) + 1;
    kept[out] ??= 0;
    if (kept[out] < o.keep) {
      kept[out]++;
      run.write("sample", { n, done, outcome: out, http: { status: r.status, ms: r.ms, ray: r.ray, cf_error: r.cf_error, cf_title: r.cf_title, body_head: r.body_head, client_error: r.client_error } });
    }
    if (!firstLimited && (r.cf_error || (r.status !== 200 && r.status !== 0))) {
      firstLimited = { n, done, ok_before: totals.http200 ?? 0, ts: new Date().toISOString(), outcome: out };
      console.log("first non-200:", JSON.stringify(firstLimited));
      stopAt = Date.now() + o["after-seconds"] * 1000;
      checkOthers().catch((e) => console.error(e));
    }
    if (done % 5000 === 0) console.log(`${done} done`, JSON.stringify(totals));
  }
}

// While limited: does anything else on the account still answer?
async function checkOthers() {
  await sleep(5000);
  const targets = [
    ...o.also.split(",").filter(Boolean).map((p) => ({ name: p, path: p, base: cfg.base })),
    ...(process.env.OTHER_URLS ?? "").split(",").filter(Boolean).map((u) => ({ name: u, path: "", base: u.replace(/\/$/, "") })),
  ];
  for (const t of targets) {
    const r = await call({ ...cfg, base: t.base }, t.path, { lab: t.path.startsWith("/lab/") });
    run.write("other_check", { name: t.name.replace(/[a-z0-9-]+\.[a-z0-9-]+\.workers\.dev/gi, "<worker>.<subdomain>.workers.dev"), outcome: outcome(r), http: { status: r.status, ray: r.ray, cf_error: r.cf_error, cf_title: r.cf_title, body_head: r.body_head } });
    console.log("while limited:", t.name, outcome(r));
  }
}

await Promise.all(Array.from({ length: o.concurrency }, worker));
flush();
const summary = { documented_limit: cap, sent: done, totals, firstLimited, seconds: Math.round((Date.now() - t0) / 1000),
  note: "ok_before counts only this run. Earlier requests that UTC day (probes, cron runs) come from scripts/analytics.mjs." };
run.end(summary);
console.log(JSON.stringify(summary, null, 2));
