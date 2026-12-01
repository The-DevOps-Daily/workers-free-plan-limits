#!/usr/bin/env node
// Fills the separate wfpl-storage database with random blobs until D1
// refuses, recording the size D1 reports after each batch, then checks
// what still works (read, small insert, delete). Each blob row is one row
// written, so 500 MB costs about 270 of the 100,000 daily rows written.
// Delete the database afterwards: npx wrangler d1 delete wfpl-storage
import { args, call, config, openRun, outcome, pid, sleep } from "./lib.mjs";

const o = args({ count: 10, bytes: 1900000, "max-mb": 0, "after-errors": 3, "gap-ms": 300 });
const cfg = config();
const run = openRun("d1-storage", cfg.mode, o);
let sizeAfter = null;
let firstError = null;
let errors = 0;
let calls = 0;
while (errors < o["after-errors"]) {
  if (o["max-mb"] && sizeAfter !== null && sizeAfter >= o["max-mb"] * 1e6 && !firstError) break;
  const id = pid("blob");
  const r = await call(cfg, `/lab/d1/blob?count=${o.count}&bytes=${o.bytes}`, { pid: id, timeoutMs: 120_000 });
  calls++;
  const err = r.json?.error ?? null;
  run.write("request", { pid: id, outcome: outcome(r), size_after: r.json?.sizeAfter ?? null, error: err, http: { status: r.status, ms: r.ms, ray: r.ray, cf_error: r.cf_error, cf_title: r.cf_title, body_head: r.body_head } });
  if (r.status === 200 && !err) sizeAfter = r.json.sizeAfter;
  else {
    firstError ??= { size_before: sizeAfter, calls, outcome: outcome(r), error: err, body_head: r.body_head };
    errors++;
  }
  if (calls % 5 === 0) console.log(`${calls} calls, size ${(sizeAfter / 1e6).toFixed(1)} MB`);
  await sleep(o["gap-ms"]);
}
const check = await call(cfg, "/lab/d1/storage-check", { pid: pid("check") });
run.write("app_check", { name: "storage-check", outcome: outcome(check), worker: check.json });
run.end({ last_ok_size_bytes: sizeAfter, calls, firstError, after: check.json });
console.log(JSON.stringify({ sizeAfter, firstError, after: check.json }, null, 2));
