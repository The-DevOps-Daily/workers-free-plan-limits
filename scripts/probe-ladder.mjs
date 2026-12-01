#!/usr/bin/env node
// Sends a ladder of increasing work to one lab route and records what came
// back: the Worker's JSON, or a Cloudflare error page (1102 for CPU or
// memory). Pair it with scripts/tail.mjs in the cloud: the tail is where the
// CPU time and the outcome of each invocation come from.
//
//   node scripts/probe-ladder.mjs --route cpu --param units --values 1,2,4,8,16 --reps 10
//   node scripts/probe-ladder.mjs --route pbkdf2 --param iterations --values 10000,50000,100000
//   node scripts/probe-ladder.mjs --route unfurl --param kb --values 50,200,1000,5000
//   node scripts/probe-ladder.mjs --route memory --param mb --values 32,64,100,120,140
//   node scripts/probe-ladder.mjs --route wait --param ms --values 100,2000
// Sustained: the same value once per --gap-ms for --duration seconds, to see
// whether "infrequent" overruns turn into terminations when they are constant.
//   node scripts/probe-ladder.mjs --route cpu --param units --sustain 60 --gap-ms 1000 --duration 300
// Mixed: one heavy request in every --every, the rest light.
//   node scripts/probe-ladder.mjs --route cpu --param units --mixed 4,200 --every 10 --duration 300
import { args, call, config, openRun, outcome, pid, sleep } from "./lib.mjs";

const o = args({ route: "cpu", param: "units", values: "1,2,4,8,16,32,64,128,256,512,1024", reps: 10, "gap-ms": 300, sustain: "", mixed: "", every: 10, duration: 300 });
const cfg = config();
const run = openRun(`ladder-${o.route}`, cfg.mode, o);
const counts = {};

async function one(value, phase, i) {
  const id = pid(`${o.route}-${value}`);
  const r = await call(cfg, `/lab/${o.route}?${o.param}=${value}`, { pid: id });
  const out = outcome(r);
  const key = `${phase}:${value}`;
  counts[key] ??= {};
  counts[key][out] = (counts[key][out] ?? 0) + 1;
  run.write("request", { phase, value, i, pid: id, outcome: out, http: { status: r.status, ms: r.ms, ray: r.ray, cf_error: r.cf_error, cf_title: r.cf_title, body_head: r.body_head, client_error: r.client_error }, worker: r.json });
  return out;
}

if (o.sustain) {
  const end = Date.now() + o.duration * 1000;
  for (let i = 0; Date.now() < end; i++) {
    await one(Number(o.sustain), "sustain", i);
    await sleep(o["gap-ms"]);
  }
} else if (o.mixed) {
  const [light, heavy] = o.mixed.split(",").map(Number);
  const end = Date.now() + o.duration * 1000;
  for (let i = 0; Date.now() < end; i++) {
    const heavyNow = i % o.every === o.every - 1;
    await one(heavyNow ? heavy : light, heavyNow ? "mixed-heavy" : "mixed-light", i);
    await sleep(o["gap-ms"]);
  }
} else {
  for (const value of o.values.split(",").map(Number)) {
    for (let i = 0; i < o.reps; i++) {
      await one(value, "ladder", i);
      await sleep(o["gap-ms"]);
    }
    console.log(value, JSON.stringify(counts[`ladder:${value}`]));
  }
}
run.end({ counts });
