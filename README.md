# workers-free-plan-limits

Measure what each Cloudflare Workers Free plan limit actually does when you hit it: the 100,000 daily requests, 10 ms of CPU, 50 subrequests, the D1 and KV daily allowances, Cron Triggers and Worker size. It uses a small, ordinary app (Shelf, a read-later API on Workers, D1, KV and a Cron Trigger) plus a set of probe scripts that push one limit at a time and record what came back.

```bash
npm ci
npm run dry-run        # every probe against `wrangler dev`, small sizes, results in results/local/
```

The dry run proves the scripts and the record format. Local `workerd` enforces none of the free plan's limits, so local results say nothing about Cloudflare. The numbers come from a cloud run on a dedicated free account (below).

## The app

Shelf is a read-later API. You save a URL; the Worker fetches the page and pulls out its title; lists are cached in KV for a minute; a Cron Trigger re-checks the oldest bookmarks for dead links every 15 minutes.

| Route | What it does | Free-plan cost per call |
| --- | --- | --- |
| `POST /api/bookmarks` | fetch the page, parse the title with HTMLRewriter, insert | 1+ subrequests, CPU grows with page size, D1 rows written |
| `GET /api/bookmarks[?tag=]` | latest 50, from KV or D1 | 1 KV read; on a miss, D1 rows read and 1 KV write |
| `GET /api/bookmarks/:id` | one bookmark | 1 D1 row read |
| `GET /api/search?q=` | substring search over titles and URLs | reads every bookmark (no index can help) |
| `DELETE /api/bookmarks/:id` | delete | D1 rows written |
| cron `*/15 * * * *` | HEAD-check the `CHECK_BATCH` oldest bookmarks | one subrequest per check |

Write routes need `API_TOKEN`. The `/lab/*` routes used by the probes need `LAB_TOKEN`; without that secret they answer 404.

## The probes

| Script | Limit | How |
| --- | --- | --- |
| `probe-ladder.mjs --route cpu` | 10 ms CPU per request | a ladder of pure-JS work, then sustained and mixed runs; CPU and outcome per invocation come from `wrangler tail` |
| `probe-ladder.mjs --route pbkdf2 / unfurl` | 10 ms CPU, realistic work | PBKDF2 iterations (WebCrypto) and HTMLRewriter on pages of N KB |
| `probe-ladder.mjs --route memory` | 128 MB per isolate | allocate N MB |
| `probe-ladder.mjs --route wait` | wall time is not CPU | a timer, no work |
| `probe-subrequests.mjs` | 50 subrequests, 50 D1 queries, 1,000 KV operations, 50 Cache API calls | plans such as `fetch:51`, `d1:51`, `fetch:40,d1:20`, `fetch:26@1` (each fetch follows 1 redirect); the target server counts what really arrived |
| `probe-d1-daily.mjs` | 100,000 rows written, 5,000,000 rows read a day | burn the allowance with counted queries, then check what the app still does |
| `probe-d1-storage.mjs` | 500 MB per database | fill a separate database with random blobs |
| `probe-kv-daily.mjs` | 1,000 writes, 100,000 reads, 1,000 lists a day; 1 write per second per key | burn, then check; bulk reads first to see whether the limit counts keys or calls |
| `probe-requests-daily.mjs` | 100,000 requests a day | send until the limit, keep going, check what else still answers; `--watch` for the 00:00 UTC reset |
| `probe-cron.mjs` | 5 Cron Triggers per account | deploy a second Worker with 4, then 5 triggers |
| `probe-size.mjs` | 64 MiB Worker size, 1 s startup | deploy incompressible bundles of 1 to 65 MiB |
| `probe-check.mjs` | is an allowance still used up? | one recorded request per path, for late and after-reset checks |
| `analytics.mjs` | what Cloudflare reports | GraphQL Analytics for the same windows |

`limits.json` holds the documented value, scope and reset of every limit, with the source page and the date it was checked.

## Running it in the cloud

The probes use up account-wide daily limits on purpose. **Never run them on an account that serves anything.** Create a separate free Cloudflare account; `scripts/preflight.mjs` refuses to continue if the account holds any Worker, D1 database or KV namespace not named `wfpl-*`.

```bash
export CLOUDFLARE_ACCOUNT_ID=...   # the test account
export CLOUDFLARE_API_TOKEN=...    # Workers Scripts Edit, D1 Edit, Workers KV Storage Edit,
                                   # Account Analytics Read, Workers Tail Read
npx wrangler d1 create wfpl-shelf
npx wrangler d1 create wfpl-storage
npx wrangler kv namespace create wfpl-cache
# Copy wrangler.jsonc to wrangler.cloud.jsonc (git-ignored), put the three ids
# and PROBE_TARGET (http://<vm-ip-with-dashes>.sslip.io) into the copy.
W="npx wrangler -c wrangler.cloud.jsonc"
$W d1 migrations apply DB --remote
$W d1 migrations apply DB_STORAGE --remote
$W secret put API_TOKEN
$W secret put LAB_TOKEN
$W deploy
npx wrangler deploy -c probes/second/wrangler.jsonc   # used while over the request limit
node scripts/preflight.mjs
```

The external target for the subrequest and unfurl probes is `scripts/target-server.mjs` on a short-lived VM (`PORT=80`). Workers cannot fetch a bare IP address, hence the sslip.io hostname. Then, with `BASE_URL`, `LAB_TOKEN` and `TARGET_URL` set:

```bash
node scripts/tail.mjs &                       # outcome and CPU time per invocation
node scripts/probe-ladder.mjs --route cpu --param units
node scripts/probe-subrequests.mjs
node scripts/analytics.mjs --today
```

Order matters, and two of our own mistakes are why:

- A used-up daily limit stays used up until 00:00 UTC, so run per-invocation probes first, then KV and D1, then requests late in the UTC day.
- Heavy CPU requests spend an allowance that later requests on the same Worker inherit. Leave the Worker idle for 10 minutes before any probe after a CPU-heavy one, or its requests can die with Error 1102 for reasons that have nothing to do with the limit you are measuring.
- The daily limits are enforced minutes late. A burn that stops itself a minute after passing the limit never sees the refusal; follow it with `scripts/probe-check.mjs` over the next 15 minutes.
- `wrangler tail` drops events above roughly 1 request a second, so CPU numbers come from a sample. Keep probe rates low where CPU time matters.

## Results

The write-up of the 2026-12-01 run is [Cloudflare Workers Free Plan Limits, Measured](https://devops-daily.com/posts/cloudflare-workers-free-plan-limits-measured). The raw run files are in `results/cloud/2026-12-01/`, the runs we threw away (and why) in `results/discarded/`, and `results/CODE_VERSIONS.md` maps each code hash to a commit. The test VM's IP, the account id and the account's workers.dev subdomain were replaced with placeholders after the run.

Every run writes `results/<local|cloud>/<UTC day>/<probe>-<run id>.jsonl`. Each line carries the schema version, run id, probe, mode and a hash of the code and inputs (`results/schema.json`). `npm run summarize -- --mode cloud` checks every line, refuses runs made with different code, joins the ladder runs with the tail events, and writes `summary.md`.

## Known gaps in the 2026-12-01 run

- **The 00:00 UTC reset was not observed directly.** The overnight script started its reset watch (`probe-requests-daily.mjs --watch`) and the after-reset check at 23:52 UTC, but both exited at once: `config()` refuses cloud runs when `results/cloud/preflight.json` is older than 12 hours, and the night script did not re-run `preflight.mjs` first. See `results/logs/night.log`. What we have instead: Shelf's cron runs failed on the D1 read refusal every 15 minutes up to 23:45:58 UTC and succeeded from 00:00:58 UTC (`results/cloud/2026-12-01/analytics-around-reset.json`), and a check at 01:15 UTC on 2026-12-02 found KV writes, reads and lists and D1 reads and writes all working (`results/cloud/2026-12-02/check-morning-*.jsonl`). If you schedule a long run, call `scripts/preflight.mjs` again before each late step.
- **The request limit never triggered.** 225,027 requests on the account that day (Cloudflare's count) and no Error 1027, so there was no request block or reset to observe, and fail open versus fail closed (route settings on a zone) was not tested.
- **Some checks are only in the logs.** The second Worker's static asset and dynamic route were checked with `curl` at 23:52 UTC; those results are in `results/logs/night.log`, not in a JSONL run file.
- **`wrangler tail` dropped events** above roughly one request a second, so CPU numbers for the fast ladders come from 38% to 44% of the requests.

`results/logs/` holds the runner's console logs, with the VM address, account id and workers.dev subdomain replaced by placeholders.

## Versions

wrangler 4.163.0, workerd 1.20261116.1, Node 22 or later. Limits checked against Cloudflare's documentation on 2026-12-01.

## License

MIT
