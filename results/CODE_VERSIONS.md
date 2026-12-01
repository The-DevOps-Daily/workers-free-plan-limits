# Code versions

Every result line carries `code_hash`: a hash of `src/`, `scripts/`, `migrations*/`, `probes/`, `wrangler.jsonc`, `package*.json` and `limits.json` (see `codeHash()` in `scripts/lib.mjs`). This maps each hash to the commit that produces it. The Worker code under `src/` is the same in every version listed.

| code_hash | commit | change |
| --- | --- | --- |
| `fef170c271862044` | 6ba4d6a | Shelf app, free-plan limit probes, results schema and a local dry run |
| `8c98db483eaa7396` | 37d6df3 | Verify account tokens in preflight; keep the workers.dev host out of results |
| `1fe9693acfdde33f` | ae14f11 | Parse the HTML form of Cloudflare error pages; record the page title |
| `6ec45d432b7046d3` | 3515442 | Second Worker with static assets for the over-the-limit checks |
| `4f1b69395cef452f` | b590c0e | Size probe: --sourcemaps option; redact account ids in deploy output |
| `90689404876c608c` | fee0ceb | Redact the account id anywhere in recorded output |
| `8d50b8012da406b9` | 4b09ca1 | Size probe: retry the first request while a new workers.dev route propagates |
| `2f5b03fb3ee47f79` | 66228cd | probe-check: one recorded request per path, for late and after-reset checks |
