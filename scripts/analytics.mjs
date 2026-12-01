#!/usr/bin/env node
// Pulls what Cloudflare's GraphQL Analytics API reports for a time window,
// one dataset per query so one bad dataset does not hide the others, and
// writes the raw answers to results/cloud/<day>/analytics-<label>.json.
//
//   node scripts/analytics.mjs --today                     # usage so far vs the free limits
//   node scripts/analytics.mjs --from 2026-12-03T00:00:00Z --to 2026-12-04T00:00:00Z --label day1
//   node scripts/analytics.mjs --introspect                # list the fields of each dataset
// Needs Account Analytics Read. These datasets are sampled; record the
// numbers as Cloudflare reports them and compare with the probes' own counts.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { ROOT, args, limit, utcDay } from "./lib.mjs";
import { cfEnv, graphql } from "./cf-api.mjs";

const o = args({ from: "", to: "", label: "", today: false, introspect: false });
const { account } = cfEnv();

const DATASETS = {
  workers: `workersInvocationsAdaptive(limit: 10000, filter: { datetime_geq: $from, datetime_lt: $to }) {
      sum { requests errors subrequests cpuTimeUs }
      quantiles { cpuTimeP50 cpuTimeP90 cpuTimeP99 cpuTimeP999 }
      dimensions { scriptName status datetimeHour }
    }`,
  scheduled: `workersInvocationsScheduled(limit: 10000, filter: { datetime_geq: $from, datetime_lt: $to }) {
      scriptName cron status scheduledDatetime datetime cpuTimeUs
    }`,
  d1: `d1AnalyticsAdaptiveGroups(limit: 10000, filter: { datetimeHour_geq: $from, datetimeHour_lt: $to }) {
      sum { readQueries writeQueries rowsRead rowsWritten }
      dimensions { databaseId datetimeHour }
    }`,
  d1Queries: `d1QueriesAdaptiveGroups(limit: 10000, filter: { datetime_geq: $from, datetime_lt: $to }) {
      count
      sum { rowsRead rowsWritten }
      dimensions { databaseId }
    }`,
  d1Storage: `d1StorageAdaptiveGroups(limit: 1000, filter: { date_geq: $fromDate, date_leq: $toDate }) {
      max { databaseSizeBytes }
      dimensions { databaseId date }
    }`,
  kv: `kvOperationsAdaptiveGroups(limit: 10000, filter: { datetime_geq: $from, datetime_lt: $to }) {
      sum { requests }
      dimensions { namespaceId actionType datetimeHour }
    }`,
};

if (o.introspect) {
  // Field lists, to repair a query when Cloudflare renames something.
  const names = ["AccountWorkersInvocationsAdaptive", "AccountWorkersInvocationsScheduled", "AccountD1AnalyticsAdaptiveGroups", "AccountD1QueriesAdaptiveGroups", "AccountD1StorageAdaptiveGroups", "AccountKvOperationsAdaptiveGroups"];
  for (const n of names) {
    const r = await graphql(`query ($n: String!) { __type(name: $n) { name fields { name type { name kind ofType { name } } } } }`, { n });
    console.log(n, JSON.stringify(r.data?.__type?.fields?.map((f) => f.name) ?? r.errors));
  }
  process.exit(0);
}

const now = new Date();
const from = o.today ? `${utcDay(now)}T00:00:00Z` : o.from;
const to = o.today ? now.toISOString().replace(/\.\d+Z$/, "Z") : o.to;
if (!from || !to) throw new Error("give --today, or --from and --to (ISO times, UTC)");
const vars = { account, from, to, fromDate: from.slice(0, 10), toDate: to.slice(0, 10) };

const out = { window: { from, to }, fetched_at: new Date().toISOString(), datasets: {} };
for (const [key, body] of Object.entries(DATASETS)) {
  const query = `query ($account: String!, $from: Time!, $to: Time!, $fromDate: Date!, $toDate: Date!) {
    viewer { accounts(filter: { accountTag: $account }) { rows: ${body} } }
  }`;
  const r = await graphql(query, vars);
  out.datasets[key] = r.errors?.length ? { errors: r.errors } : { rows: r.data.viewer.accounts[0].rows };
}

const sum = (rows, f) => (rows ?? []).reduce((n, r) => n + f(r), 0);
const w = out.datasets.workers.rows;
const d = out.datasets.d1.rows;
const k = out.datasets.kv.rows;
out.totals = {
  workers_requests: w ? sum(w, (r) => r.sum.requests) : null,
  workers_errors: w ? sum(w, (r) => r.sum.errors) : null,
  scheduled_invocations: out.datasets.scheduled.rows?.length ?? null,
  d1_rows_read: d ? sum(d, (r) => r.sum.rowsRead) : null,
  d1_rows_written: d ? sum(d, (r) => r.sum.rowsWritten) : null,
  kv_by_action: k ? Object.fromEntries(Object.entries(Object.groupBy(k, (r) => r.dimensions.actionType)).map(([a, rows]) => [a, sum(rows, (r) => r.sum.requests)])) : null,
};

const dir = join(ROOT, "results", "cloud", from.slice(0, 10));
mkdirSync(dir, { recursive: true });
const file = join(dir, `analytics-${o.label || (o.today ? "today-" + now.toISOString().slice(11, 16).replace(":", "") : "window")}.json`);
writeFileSync(file, JSON.stringify(out, null, 2) + "\n");
console.log(`wrote ${file}`);

const t = out.totals;
const line = (name, used, cap) => console.log(`${name.padEnd(18)} ${used === null ? "n/a" : used.toLocaleString("en-US").padStart(11)} / ${cap.toLocaleString("en-US")}${used === null ? "" : `  ${((used / cap) * 100).toFixed(1)}%`}`);
line("Workers requests", t.workers_requests, limit("requests_per_day"));
line("D1 rows read", t.d1_rows_read, limit("d1_rows_read_per_day"));
line("D1 rows written", t.d1_rows_written, limit("d1_rows_written_per_day"));
for (const [a, n] of Object.entries(t.kv_by_action ?? {})) console.log(`KV ${a}`.padEnd(18), n.toLocaleString("en-US").padStart(11));
for (const [key, v] of Object.entries(out.datasets)) if (v.errors) console.log(`dataset ${key} failed: ${v.errors[0]?.message}`);
