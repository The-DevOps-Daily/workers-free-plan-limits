#!/usr/bin/env bash
# Runs every probe against `wrangler dev` (local workerd, Miniflare D1 and KV)
# with small sizes, to prove the scripts and the record format work before a
# cloud run. Local runs enforce none of the free plan's limits, so these
# results say nothing about Cloudflare; they are written to results/local/.
set -euo pipefail
cd "$(dirname "$0")/.."

for port in 8811 8812; do
  if (exec 3<>"/dev/tcp/127.0.0.1/$port") 2>/dev/null; then echo "port $port is in use; stop that process first" >&2; exit 1; fi
done
[ -f .dev.vars ] || cp .dev.vars.example .dev.vars
rm -rf .wrangler/state
npx wrangler d1 migrations apply DB --local >/dev/null
npx wrangler d1 migrations apply DB_STORAGE --local >/dev/null

# Own process groups, so the cleanup also stops workerd and esbuild.
PORT=8812 setsid node scripts/target-server.mjs > /tmp/wfpl-target.log 2>&1 &
TARGET_PID=$!
setsid node_modules/.bin/wrangler dev --port 8811 --ip 127.0.0.1 > /tmp/wfpl-dev.log 2>&1 &
DEV_PID=$!
trap 'kill -- -$TARGET_PID -$DEV_PID 2>/dev/null || true' EXIT
for _ in $(seq 1 60); do curl -fsS http://127.0.0.1:8811/healthz >/dev/null 2>&1 && break; sleep 1; done
curl -fsS http://127.0.0.1:8811/healthz

API_TOKEN=$(grep ^API_TOKEN= .dev.vars | cut -d= -f2-)
echo "== app: create, list (miss, hit), search, get, cron"
for i in $(seq 1 20); do
  curl -fsS -X POST http://127.0.0.1:8811/api/bookmarks -H "authorization: Bearer $API_TOKEN" \
    -H 'content-type: application/json' -d "{\"url\":\"http://127.0.0.1:8812/page?kb=$((i * 10))&n=$i\",\"tags\":[\"probe\"]}" >/dev/null
done
curl -fsS -o /dev/null -w 'list %{http_code} ' http://127.0.0.1:8811/api/bookmarks; curl -fsS -D - -o /dev/null http://127.0.0.1:8811/api/bookmarks | grep -i x-cache
curl -fsS 'http://127.0.0.1:8811/api/search?q=probe' | head -c 200; echo
curl -fsS http://127.0.0.1:8811/api/bookmarks/1 | head -c 200; echo
curl -fsS 'http://127.0.0.1:8811/cdn-cgi/local/scheduled?format=json'; echo
grep -o '"cron":[^}]*' /tmp/wfpl-dev.log | tail -1 || true

echo "== probes"
node scripts/probe-ladder.mjs --route cpu --param units --values 1,10,100 --reps 3 --gap-ms 50
node scripts/probe-ladder.mjs --route pbkdf2 --param iterations --values 10000,100000 --reps 2 --gap-ms 50
node scripts/probe-ladder.mjs --route unfurl --param kb --values 50,1000 --reps 2 --gap-ms 50
node scripts/probe-ladder.mjs --route memory --param mb --values 16,64 --reps 2 --gap-ms 50
node scripts/probe-ladder.mjs --route wait --param ms --values 500 --reps 1
node scripts/probe-ladder.mjs --route cpu --param units --sustain 5 --gap-ms 100 --duration 3
node scripts/probe-ladder.mjs --route cpu --param units --mixed 1,50 --every 5 --gap-ms 100 --duration 3
node scripts/probe-subrequests.mjs --reps 1 --gap-ms 50
node scripts/probe-d1-daily.mjs --what index
node scripts/probe-d1-daily.mjs --what virtual
node scripts/probe-d1-daily.mjs --what seed --rows 20000
node scripts/probe-d1-daily.mjs --what writes --max-rows 30000 --gap-ms 0
node scripts/probe-d1-daily.mjs --what reads --max-rows 300000 --gap-ms 0
node scripts/probe-d1-storage.mjs --count 5 --max-mb 40 --gap-ms 0
node scripts/probe-kv-daily.mjs --what writes --max-keys 300 --gap-ms 0
node scripts/probe-kv-daily.mjs --what reads --max-keys 3000 --gap-ms 0
node scripts/probe-kv-daily.mjs --what same-key
node scripts/probe-kv-daily.mjs --what lists --max-keys 200 --gap-ms 0
node scripts/probe-requests-daily.mjs --max 2000 --rps 400 --concurrency 16
node scripts/probe-size.mjs --mib 1,63,65
node scripts/probe-cron.mjs --counts 4,5
node scripts/summarize.mjs --mode local
