#!/usr/bin/env node
// Uses up the KV daily allowance on purpose and records where it stopped.
//   --what writes    put distinct keys until KV refuses (1,000 a day on Free)
//   --what reads     bulk reads first (100 keys per call): does the daily
//                    limit count keys or calls? Then single reads.
//   --what same-key  several writes to one key in a burst (1 per second)
//   --what lists     list calls until KV refuses (1,000 a day on Free)
// Like the D1 limits, these are per account and reset at 00:00 UTC.
// --max-keys stops early (the local dry run has no limits).
import { args, call, config, limit, openRun, outcome, pid, sleep } from "./lib.mjs";

const o = args({ what: "writes", "max-keys": 0, "max-calls": 3000, "after-errors": 5, "gap-ms": 200 });
const cfg = config();
const run = openRun(`kv-${o.what}`, cfg.mode, o);

async function lab(path, phase) {
  const id = pid(`kv-${o.what}`);
  const r = await call(cfg, path, { pid: id });
  run.write("request", { phase, path, pid: id, outcome: outcome(r), completed: r.json?.completed ?? null, keys: r.json?.keys ?? null, error: r.json?.error ?? null, http: { status: r.status, ms: r.ms, ray: r.ray, cf_error: r.cf_error, cf_title: r.cf_title, body_head: r.body_head } });
  return r;
}

let summary;
if (o.what === "same-key") {
  const results = [];
  for (let i = 0; i < 5; i++) {
    const r = await lab("/lab/kv/same-key?n=5&prefix=same", "burst");
    results.push({ completed: r.json?.completed, error: r.json?.error?.message ?? null });
  }
  summary = { results };
} else {
  const paths = {
    writes: (i) => `/lab/kv/write?n=100&prefix=w${i}`,
    lists: () => "/lab/kv/list?n=100&prefix=w0",
    reads: (i, bulk) => (bulk ? "/lab/kv/read?n=10&bulk=1&prefix=w0" : "/lab/kv/read?n=1000&prefix=w0"),
  };
  if (!paths[o.what]) throw new Error("--what must be writes, reads, same-key or lists");
  const cap = { writes: limit("kv_writes_per_day"), lists: limit("kv_lists_per_day"), reads: limit("kv_reads_per_day") }[o.what];
  let keys = 0;
  let ops = 0;
  let calls = 0;
  let firstError = null;
  let errors = 0;
  // Reads: bulk until 1.5x the documented key limit, then single reads.
  let bulk = o.what === "reads";
  let bulkPhase = null;
  while (errors < o["after-errors"] && calls < o["max-calls"]) {
    if (o["max-keys"] && (o.what === "lists" ? ops : keys) >= o["max-keys"] && !firstError) break;
    if (bulk && keys >= cap * 1.5 && !firstError) {
      bulkPhase = { keys, ops, refused: false };
      bulk = false;
    }
    const r = await lab(paths[o.what](calls, bulk), firstError ? "after_limit" : bulk ? "bulk" : "single");
    calls++;
    keys += r.json?.keys ?? 0;
    ops += r.json?.completed ?? 0;
    const err = r.json?.error ?? null;
    if (r.status !== 200 || err) {
      firstError ??= { keys, ops, calls, bulk, ts: new Date().toISOString(), outcome: outcome(r), error: err, body_head: r.body_head };
      if (bulk) bulkPhase = { keys, ops, refused: true };
      errors++;
    }
    if (calls % 10 === 0) console.log(`${calls} calls, ${ops} operations, ${keys} keys`);
    await sleep(o["gap-ms"]);
  }
  summary = { documented_limit: cap, this_run_keys: keys, this_run_operations: ops, calls, bulkPhase, firstError,
    note: "Counts only this run; add earlier usage from scripts/analytics.mjs before comparing with the limit." };
}
run.end(summary);
console.log(JSON.stringify(summary, null, 2));
