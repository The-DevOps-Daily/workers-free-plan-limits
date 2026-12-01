#!/usr/bin/env node
// Run before any cloud probe. The probes use up account-wide daily limits
// (requests, D1 rows, KV operations), so they must run on an account that
// holds nothing else. This lists the account's Workers, D1 databases and KV
// namespaces and refuses if anything is not named wfpl-*.
//   CLOUDFLARE_API_TOKEN=... CLOUDFLARE_ACCOUNT_ID=... node scripts/preflight.mjs
import { createHash } from "node:crypto";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { ROOT } from "./lib.mjs";
import { cfEnv, cfGet } from "./cf-api.mjs";

const { account } = cfEnv();
// Account-owned tokens verify on the account endpoint, user tokens on /user.
let tokenStatus = null;
for (const path of [`/accounts/${account}/tokens/verify`, "/user/tokens/verify"]) {
  try {
    tokenStatus = (await cfGet(path)).status;
    break;
  } catch {}
}
if (tokenStatus !== "active") throw new Error(`token is not active (${tokenStatus})`);
const workers = (await cfGet(`/accounts/${account}/workers/scripts`)).map((s) => s.id);
const d1 = (await cfGet(`/accounts/${account}/d1/database?per_page=100`)).map((d) => d.name);
const kv = (await cfGet(`/accounts/${account}/storage/kv/namespaces?per_page=100`)).map((n) => n.title);
let subdomain = null;
try {
  subdomain = (await cfGet(`/accounts/${account}/workers/subdomain`)).subdomain;
} catch {}
const foreign = [...workers.map((n) => `worker ${n}`), ...d1.map((n) => `d1 ${n}`), ...kv.map((n) => `kv ${n}`)].filter((s) => !s.split(" ")[1].startsWith("wfpl-"));
const ok = foreign.length === 0;
const out = {
  checked_at: new Date().toISOString(),
  // Only a hash: the results are meant to be published.
  account_sha256_12: createHash("sha256").update(account).digest("hex").slice(0, 12),
  ok,
  workers,
  d1,
  kv,
  workers_dev_subdomain_set: Boolean(subdomain),
  foreign,
};
mkdirSync(join(ROOT, "results", "cloud"), { recursive: true });
writeFileSync(join(ROOT, "results", "cloud", "preflight.json"), JSON.stringify(out, null, 2) + "\n");
console.log(JSON.stringify(out, null, 2));
if (!ok) {
  console.error(`Refusing: this account holds resources that are not part of this project (${foreign.join(", ")}). Use a separate free account for the probes.`);
  process.exit(1);
}
