#!/usr/bin/env node
// Streams `wrangler tail --format json` for the Shelf Worker into
// results/cloud/<day>/tail-<time>.jsonl, one event per line. Run it in a
// second terminal during the ladder and subrequest probes: each event holds
// the invocation's outcome (ok, exceededCpu, exceededMemory, ...), CPU and
// wall time where Cloudflare reports them, and the probe id the Worker logs.
//   node scripts/tail.mjs [--worker wfpl-shelf]
import { spawn } from "node:child_process";
import { createWriteStream, mkdirSync } from "node:fs";
import { join } from "node:path";
import { ROOT, args, utcDay } from "./lib.mjs";

const o = args({ worker: "wfpl-shelf" });
const dir = join(ROOT, "results", "cloud", utcDay());
mkdirSync(dir, { recursive: true });
const file = join(dir, `tail-${new Date().toISOString().slice(11, 19).replace(/:/g, "")}.jsonl`);
const out = createWriteStream(file, { flags: "a" });
const child = spawn(join(ROOT, "node_modules", ".bin", "wrangler"), ["tail", o.worker, "--format", "json"], { cwd: ROOT, stdio: ["ignore", "pipe", "inherit"] });

// wrangler prints each event as indented JSON over several lines. Split the
// stream on balanced braces, skipping braces inside strings.
let buf = "";
let depth = 0;
let inStr = false;
let esc = false;
let n = 0;
child.stdout.setEncoding("utf8");
child.stdout.on("data", (chunk) => {
  for (const ch of chunk) {
    if (depth === 0 && ch !== "{") continue;
    buf += ch;
    if (inStr) {
      if (esc) esc = false;
      else if (ch === "\\") esc = true;
      else if (ch === '"') inStr = false;
      continue;
    }
    if (ch === '"') inStr = true;
    else if (ch === "{") depth++;
    else if (ch === "}" && --depth === 0) {
      try {
        // The workers.dev host names the account; keep it out of results.
        const line = JSON.stringify({ received_at: new Date().toISOString(), event: JSON.parse(buf) }).replace(/[a-z0-9-]+\.[a-z0-9-]+\.workers\.dev/gi, "<worker>.<subdomain>.workers.dev");
        out.write(line + "\n");
        if (++n % 100 === 0) console.error(`${n} events`);
      } catch {}
      buf = "";
    }
  }
});
console.error(`writing ${file}`);
process.on("SIGINT", () => child.kill("SIGINT"));
child.on("exit", (code) => {
  out.end();
  console.error(`tail exited (${code}), ${n} events`);
});
