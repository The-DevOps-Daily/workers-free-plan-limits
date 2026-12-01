#!/usr/bin/env node
// Reads the run files under results/<mode>/, checks every record against the
// schema, refuses to mix runs made with different code, joins the ladder
// runs with the tail events (by probe id), and writes summary.json and
// summary.md next to them.
//   node scripts/summarize.mjs --mode local
//   node scripts/summarize.mjs --mode cloud [--allow-mixed]
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";
import { ROOT, SCHEMA, args } from "./lib.mjs";

const o = args({ mode: "local", "allow-mixed": false });
const base = join(ROOT, "results", o.mode);
if (!existsSync(base)) throw new Error(`no results in ${relative(ROOT, base)}`);

const files = [];
const walk = (d) => {
  for (const n of readdirSync(d)) {
    const p = join(d, n);
    if (statSync(p).isDirectory()) walk(p);
    else if (n.endsWith(".jsonl")) files.push(p);
  }
};
walk(base);

const REQUIRED = ["schema", "type", "run_id", "probe", "mode", "code_hash", "seq", "ts"];
const runs = new Map();
const tail = new Map();
for (const f of files) {
  const lines = readFileSync(f, "utf8").split("\n").filter(Boolean);
  if (relative(base, f).split("/").pop().startsWith("tail-")) {
    for (const l of lines) {
      const { event } = JSON.parse(l);
      const msg = (event.logs ?? []).flatMap((x) => x.message ?? []).join(" ");
      const id = msg.match(/probe pid=(\S+)/)?.[1];
      if (id) tail.set(id, { outcome: event.outcome, cpuTime: event.cpuTime ?? null, wallTime: event.wallTime ?? null });
    }
    continue;
  }
  const recs = lines.map((l, i) => {
    const r = JSON.parse(l);
    for (const k of REQUIRED) if (!(k in r)) throw new Error(`${relative(ROOT, f)}:${i + 1} missing ${k}`);
    if (r.schema !== SCHEMA) throw new Error(`${relative(ROOT, f)}:${i + 1} schema ${r.schema}, expected ${SCHEMA}`);
    if (r.mode !== o.mode) throw new Error(`${relative(ROOT, f)}:${i + 1} is a ${r.mode} record in ${o.mode} results`);
    return r;
  });
  const ids = new Set(recs.map((r) => r.run_id));
  if (ids.size !== 1) throw new Error(`${relative(ROOT, f)} holds ${ids.size} runs; one file must be one run`);
  if (recs[0].type !== "run_start") throw new Error(`${relative(ROOT, f)} does not start with run_start`);
  const end = recs.find((r) => r.type === "run_end");
  runs.set(recs[0].run_id, { file: relative(ROOT, f), probe: recs[0].probe, hash: recs[0].code_hash, start: recs[0], end, recs, complete: Boolean(end) });
}

const hashes = new Set([...runs.values()].map((r) => r.hash));
if (hashes.size > 1 && !o["allow-mixed"]) {
  throw new Error(`runs were made with ${hashes.size} code versions (${[...hashes].join(", ")}). Re-run, or pass --allow-mixed to list them by version.`);
}

const md = [`# Results (${o.mode})`, "", `Code: ${[...hashes].join(", ")}. Runs: ${runs.size}. Generated ${new Date().toISOString()}.`, ""];
const out = { mode: o.mode, code_hashes: [...hashes], runs: [] };
for (const run of [...runs.values()].sort((a, b) => a.start.ts.localeCompare(b.start.ts))) {
  out.runs.push({ run_id: run.start.run_id, probe: run.probe, file: run.file, code_hash: run.hash, complete: run.complete, summary: run.end?.summary ?? null });
  md.push(`## ${run.probe} (${run.start.run_id})`, "", `File: \`${run.file}\`${run.complete ? "" : " (INCOMPLETE: no run_end)"}`, "");
  if (run.probe.startsWith("ladder-")) {
    const byValue = new Map();
    for (const r of run.recs.filter((x) => x.type === "request")) {
      const key = `${r.phase} ${r.value}`;
      const row = byValue.get(key) ?? { n: 0, outcomes: {}, cpu: [], tailOutcomes: {} };
      row.n++;
      row.outcomes[r.outcome] = (row.outcomes[r.outcome] ?? 0) + 1;
      const t = tail.get(r.pid);
      if (t) {
        if (t.cpuTime !== null) row.cpu.push(t.cpuTime);
        row.tailOutcomes[t.outcome] = (row.tailOutcomes[t.outcome] ?? 0) + 1;
      }
      byValue.set(key, row);
    }
    md.push("| phase, value | n | HTTP outcomes | tail outcomes | CPU ms (min / median / max, tail) |", "| --- | ---: | --- | --- | --- |");
    for (const [k, row] of byValue) {
      const c = row.cpu.sort((a, b) => a - b);
      const cpu = c.length ? `${c[0]} / ${c[Math.floor(c.length / 2)]} / ${c[c.length - 1]}` : "no tail data";
      md.push(`| ${k} | ${row.n} | ${JSON.stringify(row.outcomes)} | ${JSON.stringify(row.tailOutcomes)} | ${cpu} |`);
    }
    md.push("");
  } else {
    md.push("```json", JSON.stringify(run.end?.summary ?? null, null, 2).slice(0, 6000), "```", "");
  }
}
writeFileSync(join(base, "summary.json"), JSON.stringify(out, null, 2) + "\n");
writeFileSync(join(base, "summary.md"), md.join("\n") + "\n");
console.log(`wrote ${relative(ROOT, join(base, "summary.md"))} (${runs.size} runs, ${tail.size} tail events joined)`);
