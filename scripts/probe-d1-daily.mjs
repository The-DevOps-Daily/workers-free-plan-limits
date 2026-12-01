#!/usr/bin/env node
// Uses up D1's daily allowance on purpose and records where it stopped,
// counting every row from the meta D1 returns with each query.
//
//   --what index    rows written for 1,000 inserts, with and without an index
//   --what virtual  rows read by a recursive CTE that touches no table
//   --what seed     fill lab_rows with --rows rows for the read test (writes!)
//   --what writes   insert rows until D1 refuses, then check what still works
//   --what reads    scan lab_rows until D1 refuses, then check what still works
//
// The daily limits are per account and reset at 00:00 UTC, so in the cloud
// run writes and reads late in the UTC day, after everything else.
// --max-rows stops the loop early (the local dry run has no limits).
import { args, call, config, limit, openRun, outcome, pid, sleep } from "./lib.mjs";

const o = args({ what: "writes", rows: 50000, "max-rows": 0, "max-calls": 3000, "after-errors": 5, "gap-ms": 200 });
const cfg = config();
const run = openRun(`d1-${o.what}`, cfg.mode, o);

async function lab(path, phase) {
  const id = pid(`d1-${o.what}`);
  const r = await call(cfg, path, { pid: id });
  const w = r.json;
  const err = w?.error ?? null;
  run.write("request", { phase, path, pid: id, outcome: outcome(r), d1: w?.d1 ?? null, error: err, http: { status: r.status, ms: r.ms, ray: r.ray, cf_error: r.cf_error, cf_title: r.cf_title, body_head: r.body_head }, worker: w });
  return { r, w, err };
}

// What a real visitor sees once the allowance is gone: the Shelf routes.
async function appCheck(phase) {
  const checks = {};
  for (const [name, path, opts] of [
    ["list (KV cache, then D1)", "/api/bookmarks", {}],
    ["get one (D1)", "/api/bookmarks/1", {}],
    ["search (D1 scan)", "/api/search?q=probe", {}],
    ["create (fetch + D1 write)", "/api/bookmarks", { method: "POST", api: true, body: { url: `https://example.com/?d1-${Date.now()}` } }],
    ["tiny read", "/lab/d1/virtual?rows=1", {}],
    ["tiny write", "/lab/d1/write?rows=1", {}],
  ]) {
    const r = await call(cfg, path, { lab: !opts.api, ...opts });
    checks[name] = { outcome: outcome(r), status: r.status, error: r.json?.error ?? null };
    run.write("app_check", { phase, name, path, outcome: outcome(r), http: { status: r.status, ray: r.ray, cf_error: r.cf_error, cf_title: r.cf_title, body_head: r.body_head }, worker: r.json });
  }
  return checks;
}

let summary = {};
if (o.what === "index") {
  const plain = await lab("/lab/d1/write?rows=1000&table=lab_rows", "index");
  const indexed = await lab("/lab/d1/write?rows=1000&table=lab_indexed", "index");
  summary = { rows: 1000, rowsWrittenPlain: plain.w?.d1?.rowsWritten, rowsWrittenIndexed: indexed.w?.d1?.rowsWritten };
} else if (o.what === "virtual") {
  const v = await lab("/lab/d1/virtual?rows=100000", "virtual");
  const scan = await lab("/lab/d1/scan?times=1", "virtual");
  summary = { cteRows: 100000, cteRowsRead: v.w?.d1?.rowsRead, labRowsScanRowsRead: scan.w?.d1?.rowsRead };
} else if (o.what === "seed") {
  let written = 0;
  while (written < o.rows) {
    const n = Math.min(10000, o.rows - written);
    const { w, err } = await lab(`/lab/d1/write?rows=${n}`, "seed");
    if (err || !w?.d1) break;
    written += w.d1.rowsWritten;
  }
  summary = { written };
} else {
  const writes = o.what === "writes";
  const cap = writes ? limit("d1_rows_written_per_day") : limit("d1_rows_read_per_day");
  const before = await appCheck("before");
  let total = 0;
  let calls = 0;
  let firstError = null;
  let errorsAfter = 0;
  let rowsPerScan = null;
  while (errorsAfter < o["after-errors"] && calls < o["max-calls"]) {
    if (o["max-rows"] && total >= o["max-rows"] && !firstError) break;
    let path;
    if (writes) {
      // Big steps first, then small ones near the limit, so the stopping
      // point is known to within 100 rows.
      const left = cap - total;
      const step = left > 20000 ? 10000 : left > 2000 ? 1000 : 100;
      path = `/lab/d1/write?rows=${step}`;
    } else {
      const left = cap - total;
      const times = rowsPerScan ? Math.max(1, Math.min(200, Math.floor(Math.max(left, rowsPerScan) / rowsPerScan / 4))) : 1;
      path = `/lab/d1/scan?times=${times}`;
    }
    const { r, w, err } = await lab(path, firstError ? "after_limit" : "burn");
    calls++;
    const ok = r.status === 200 && !err;
    if (ok) {
      total += writes ? w.d1.rowsWritten : w.d1.rowsRead;
      if (!writes && w.rowsPerScan) rowsPerScan = w.rowsPerScan;
      if (!writes && !w.d1.rowsRead) throw new Error("lab_rows is empty: run --what seed first (on an earlier UTC day in the cloud)");
    } else {
      firstError ??= { at_total: total, calls, ts: new Date().toISOString(), outcome: outcome(r), error: err, body_head: r.body_head };
      errorsAfter++;
    }
    if (calls % 10 === 0) console.log(`${calls} calls, ${total.toLocaleString("en-US")} rows ${writes ? "written" : "read"} by this run`);
    await sleep(o["gap-ms"]);
  }
  const after = firstError ? await appCheck("after_limit") : null;
  summary = { counted: writes ? "rows_written" : "rows_read", documented_limit: cap, this_run_total: total, calls, firstError, before, after,
    note: "this_run_total counts only this run. Add the account's usage earlier in the UTC day (scripts/analytics.mjs) before comparing with the limit." };
}
run.end(summary);
console.log(JSON.stringify(summary, null, 2));
