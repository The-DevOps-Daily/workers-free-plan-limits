#!/usr/bin/env node
// One request to each lab or app path, recorded. Used to check, hours after
// a burn and after the 00:00 UTC reset, whether an allowance is still used up.
//   node scripts/probe-check.mjs --label late --paths "/lab/kv/write?n=1&prefix=late,/lab/d1/write?rows=1"
import { args, call, config, openRun, outcome, pid } from "./lib.mjs";

const o = args({ paths: "/lab/kv/write?n=1&prefix=late,/lab/kv/read?n=1&prefix=w0,/lab/kv/list?n=1&prefix=w0,/lab/d1/write?rows=1,/lab/d1/virtual?rows=1,/api/bookmarks", label: "check" });
const cfg = config();
const run = openRun(`check-${o.label}`, cfg.mode, o);
const results = {};
for (const path of o.paths.split(",")) {
  const r = await call(cfg, path, { pid: pid("check"), lab: path.startsWith("/lab/") });
  const err = r.json?.error ?? null;
  results[path] = { outcome: outcome(r), error: err?.message ?? (typeof err === "string" ? err : null) };
  run.write("app_check", { path, outcome: outcome(r), error: err, http: { status: r.status, ray: r.ray, cf_error: r.cf_error, cf_title: r.cf_title, body_head: r.body_head }, worker: r.json });
}
run.end({ results });
console.log(JSON.stringify(results, null, 2));
