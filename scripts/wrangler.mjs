// Runs the local wrangler binary and captures everything it prints.
import { spawnSync } from "node:child_process";
import { join } from "node:path";
import { ROOT } from "./lib.mjs";

export function wrangler(argv, { timeoutMs = 300_000 } = {}) {
  const bin = join(ROOT, "node_modules", ".bin", "wrangler");
  const t0 = Date.now();
  const r = spawnSync(bin, argv, { cwd: ROOT, encoding: "utf8", timeout: timeoutMs, env: { ...process.env, WRANGLER_SEND_METRICS: "false", FORCE_COLOR: "0" } });
  // Strip ANSI codes so the output can be matched and stored.
  const clean = (s) => (s ?? "").replace(/\x1b\[[0-9;]*m/g, "");
  return { code: r.status, ms: Date.now() - t0, stdout: clean(r.stdout), stderr: clean(r.stderr) };
}

export function requireCloudEnv() {
  if (!process.env.CLOUDFLARE_API_TOKEN || !process.env.CLOUDFLARE_ACCOUNT_ID) throw new Error("set CLOUDFLARE_API_TOKEN and CLOUDFLARE_ACCOUNT_ID for --deploy");
}
