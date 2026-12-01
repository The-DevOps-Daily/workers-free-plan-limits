# Results (local)

Code: fef170c271862044. Runs: 21. Generated 2026-12-01T09:21:49.446Z.

## ladder-cpu (20261201T092101Z-c60e33)

File: `results/local/2026-12-01/ladder-cpu-20261201T092101Z-c60e33.jsonl`

| phase, value | n | HTTP outcomes | tail outcomes | CPU ms (min / median / max, tail) |
| --- | ---: | --- | --- | --- |
| ladder 1 | 3 | {"http200":3} | {} | no tail data |
| ladder 10 | 3 | {"http200":3} | {} | no tail data |
| ladder 100 | 3 | {"http200":3} | {} | no tail data |

## ladder-pbkdf2 (20261201T092102Z-0070a8)

File: `results/local/2026-12-01/ladder-pbkdf2-20261201T092102Z-0070a8.jsonl`

| phase, value | n | HTTP outcomes | tail outcomes | CPU ms (min / median / max, tail) |
| --- | ---: | --- | --- | --- |
| ladder 10000 | 2 | {"http200":2} | {} | no tail data |
| ladder 100000 | 2 | {"http200":2} | {} | no tail data |

## ladder-unfurl (20261201T092103Z-0db066)

File: `results/local/2026-12-01/ladder-unfurl-20261201T092103Z-0db066.jsonl`

| phase, value | n | HTTP outcomes | tail outcomes | CPU ms (min / median / max, tail) |
| --- | ---: | --- | --- | --- |
| ladder 50 | 2 | {"http200":2} | {} | no tail data |
| ladder 1000 | 2 | {"http200":2} | {} | no tail data |

## ladder-memory (20261201T092103Z-90d694)

File: `results/local/2026-12-01/ladder-memory-20261201T092103Z-90d694.jsonl`

| phase, value | n | HTTP outcomes | tail outcomes | CPU ms (min / median / max, tail) |
| --- | ---: | --- | --- | --- |
| ladder 16 | 2 | {"http200":2} | {} | no tail data |
| ladder 64 | 2 | {"http200":2} | {} | no tail data |

## ladder-wait (20261201T092104Z-aab1a6)

File: `results/local/2026-12-01/ladder-wait-20261201T092104Z-aab1a6.jsonl`

| phase, value | n | HTTP outcomes | tail outcomes | CPU ms (min / median / max, tail) |
| --- | ---: | --- | --- | --- |
| ladder 500 | 1 | {"http200":1} | {} | no tail data |

## ladder-cpu (20261201T092105Z-247c4e)

File: `results/local/2026-12-01/ladder-cpu-20261201T092105Z-247c4e.jsonl`

| phase, value | n | HTTP outcomes | tail outcomes | CPU ms (min / median / max, tail) |
| --- | ---: | --- | --- | --- |
| sustain 5 | 24 | {"http200":24} | {} | no tail data |

## ladder-cpu (20261201T092108Z-3e042f)

File: `results/local/2026-12-01/ladder-cpu-20261201T092108Z-3e042f.jsonl`

| phase, value | n | HTTP outcomes | tail outcomes | CPU ms (min / median / max, tail) |
| --- | ---: | --- | --- | --- |
| mixed-light 1 | 19 | {"http200":19} | {} | no tail data |
| mixed-heavy 50 | 4 | {"http200":4} | {} | no tail data |

## subrequests (20261201T092111Z-d98699)

File: `results/local/2026-12-01/subrequests-20261201T092111Z-d98699.jsonl`

```json
{
  "summary": {
    "fetch:49": [
      {
        "completed": 49,
        "error": null,
        "target_hits": 49,
        "outcome": "http200"
      }
    ],
    "fetch:50": [
      {
        "completed": 50,
        "error": null,
        "target_hits": 50,
        "outcome": "http200"
      }
    ],
    "fetch:51": [
      {
        "completed": 51,
        "error": null,
        "target_hits": 51,
        "outcome": "http200"
      }
    ],
    "fetch:60": [
      {
        "completed": 60,
        "error": null,
        "target_hits": 60,
        "outcome": "http200"
      }
    ],
    "d1:49": [
      {
        "completed": 49,
        "error": null,
        "target_hits": 0,
        "outcome": "http200"
      }
    ],
    "d1:50": [
      {
        "completed": 50,
        "error": null,
        "target_hits": 0,
        "outcome": "http200"
      }
    ],
    "d1:51": [
      {
        "completed": 51,
        "error": null,
        "target_hits": 0,
        "outcome": "http200"
      }
    ],
    "d1batch:20": [
      {
        "completed": 20,
        "error": null,
        "target_hits": 0,
        "outcome": "http200"
      }
    ],
    "fetch:40,d1:20": [
      {
        "completed": 60,
        "error": null,
        "target_hits": 40,
        "outcome": "http200"
      }
    ],
    "d1:40,fetch:20": [
      {
        "completed": 60,
        "error": null,
        "target_hits": 20,
        "outcome": "http200"
      }
    ],
    "kv:999": [
      {
        "completed": 999,
        "error": null,
        "target_hits": 0,
        "outcome": "http200"
      }
    ],
    "kv:1000": [
      {
        "completed": 1000,
        "error": null,
        "target_hits": 0,
        "outcome": "http200"
      }
    ],
    "kv:1001": [
      {
        "completed": 1001,
        "error": null,
        "target_hits": 0,
        "outcome": "http200"
      }
    ],
    "kvbulk:60": [
      {
        "completed": 60,
        "error": null,
        "target_hits": 0,
        "outcome": "http200"
      }
    ],
    "cache:49": [
      {
        "completed": 49,
        "error": null,
        "target_hits": 0,
        "outcome": "http200"
      }
    ],
    "cache:50": [
      {
        "completed": 50,
        "error": null,
        "target_hits": 0,
        "outcome": "http200"
      }
    ],
    "cache:51": [
      {
        "completed": 51,
        "error": null,
        "target_hits": 0,
        "outcome": "http200"
      }
    ],
    "fetch:25@1": [
      {
        "completed": 25,
        "error": null,
        "target_hits": 50,
        "outcome": "http200"
      }
    ],
    "fetch:26@1": [
      {
        "completed": 26,
        "error": null,
        "target_hits": 52,
        "outcome": "http200"
      }
    ],
    "fetch:5@9": [
      {
        "completed": 5,
        "error": null,
        "target_hits": 50,
        "outcome": "http200"
      }
    ]
  }
}
```

## d1-index (20261201T092115Z-97e955)

File: `results/local/2026-12-01/d1-index-20261201T092115Z-97e955.jsonl`

```json
{
  "rows": 1000,
  "rowsWrittenPlain": 1000,
  "rowsWrittenIndexed": 2000
}
```

## d1-virtual (20261201T092116Z-3a0c0c)

File: `results/local/2026-12-01/d1-virtual-20261201T092116Z-3a0c0c.jsonl`

```json
{
  "cteRows": 100000,
  "cteRowsRead": 100001,
  "labRowsScanRowsRead": 1000
}
```

## d1-seed (20261201T092116Z-069a37)

File: `results/local/2026-12-01/d1-seed-20261201T092116Z-069a37.jsonl`

```json
{
  "written": 20000
}
```

## d1-writes (20261201T092116Z-0eab6f)

File: `results/local/2026-12-01/d1-writes-20261201T092116Z-0eab6f.jsonl`

```json
{
  "counted": "rows_written",
  "documented_limit": 100000,
  "this_run_total": 30000,
  "calls": 3,
  "firstError": null,
  "before": {
    "list (KV cache, then D1)": {
      "outcome": "http200",
      "status": 200,
      "error": null
    },
    "get one (D1)": {
      "outcome": "http200",
      "status": 200,
      "error": null
    },
    "search (D1 scan)": {
      "outcome": "http200",
      "status": 200,
      "error": null
    },
    "create (fetch + D1 write)": {
      "outcome": "http201",
      "status": 201,
      "error": null
    },
    "tiny read": {
      "outcome": "http200",
      "status": 200,
      "error": null
    },
    "tiny write": {
      "outcome": "http200",
      "status": 200,
      "error": null
    }
  },
  "after": null,
  "note": "this_run_total counts only this run. Add the account's usage earlier in the UTC day (scripts/analytics.mjs) before comparing with the limit."
}
```

## d1-reads (20261201T092117Z-fe5c16)

File: `results/local/2026-12-01/d1-reads-20261201T092117Z-fe5c16.jsonl`

```json
{
  "counted": "rows_read",
  "documented_limit": 5000000,
  "this_run_total": 1275050,
  "calls": 2,
  "firstError": null,
  "before": {
    "list (KV cache, then D1)": {
      "outcome": "http200",
      "status": 200,
      "error": null
    },
    "get one (D1)": {
      "outcome": "http200",
      "status": 200,
      "error": null
    },
    "search (D1 scan)": {
      "outcome": "http200",
      "status": 200,
      "error": null
    },
    "create (fetch + D1 write)": {
      "outcome": "http201",
      "status": 201,
      "error": null
    },
    "tiny read": {
      "outcome": "http200",
      "status": 200,
      "error": null
    },
    "tiny write": {
      "outcome": "http200",
      "status": 200,
      "error": null
    }
  },
  "after": null,
  "note": "this_run_total counts only this run. Add the account's usage earlier in the UTC day (scripts/analytics.mjs) before comparing with the limit."
}
```

## d1-storage (20261201T092118Z-b0f9d4)

File: `results/local/2026-12-01/d1-storage-20261201T092118Z-b0f9d4.jsonl`

```json
{
  "last_ok_size_bytes": 47570944,
  "calls": 5,
  "firstError": null,
  "after": {
    "ok": true,
    "route": "d1/storage-check",
    "select": {
      "ok": true,
      "sizeAfter": 47570944,
      "results": [
        {
          "n": 25
        }
      ]
    },
    "insertSmall": {
      "ok": true,
      "sizeAfter": 47570944,
      "results": []
    },
    "deleteOne": {
      "ok": true,
      "sizeAfter": 47570944,
      "results": []
    },
    "d1": {
      "queries": 3,
      "rowsRead": 27,
      "rowsWritten": 2
    }
  }
}
```

## kv-writes (20261201T092118Z-141098)

File: `results/local/2026-12-01/kv-writes-20261201T092118Z-141098.jsonl`

```json
{
  "documented_limit": 1000,
  "this_run_keys": 300,
  "this_run_operations": 300,
  "calls": 3,
  "bulkPhase": null,
  "firstError": null,
  "note": "Counts only this run; add earlier usage from scripts/analytics.mjs before comparing with the limit."
}
```

## kv-reads (20261201T092120Z-350c58)

File: `results/local/2026-12-01/kv-reads-20261201T092120Z-350c58.jsonl`

```json
{
  "documented_limit": 100000,
  "this_run_keys": 3000,
  "this_run_operations": 30,
  "calls": 3,
  "bulkPhase": null,
  "firstError": null,
  "note": "Counts only this run; add earlier usage from scripts/analytics.mjs before comparing with the limit."
}
```

## kv-same-key (20261201T092120Z-9bdbfc)

File: `results/local/2026-12-01/kv-same-key-20261201T092120Z-9bdbfc.jsonl`

```json
{
  "results": [
    {
      "completed": 5,
      "error": null
    },
    {
      "completed": 5,
      "error": null
    },
    {
      "completed": 5,
      "error": null
    },
    {
      "completed": 5,
      "error": null
    },
    {
      "completed": 5,
      "error": null
    }
  ]
}
```

## kv-lists (20261201T092121Z-a261f9)

File: `results/local/2026-12-01/kv-lists-20261201T092121Z-a261f9.jsonl`

```json
{
  "documented_limit": 1000,
  "this_run_keys": 0,
  "this_run_operations": 200,
  "calls": 2,
  "bulkPhase": null,
  "firstError": null,
  "note": "Counts only this run; add earlier usage from scripts/analytics.mjs before comparing with the limit."
}
```

## requests-daily (20261201T092121Z-e2ea2f)

File: `results/local/2026-12-01/requests-daily-20261201T092121Z-e2ea2f.jsonl`

```json
{
  "documented_limit": 100000,
  "sent": 2000,
  "totals": {
    "http200": 2000
  },
  "firstLimited": null,
  "seconds": 5,
  "note": "ok_before counts only this run. Earlier requests that UTC day (probes, cron runs) come from scripts/analytics.mjs."
}
```

## size (20261201T092126Z-7360d1)

File: `results/local/2026-12-01/size-20261201T092126Z-7360d1.jsonl`

```json
{
  "results": [
    {
      "mib": 1,
      "total_upload": "1024.15 KiB",
      "deploy_code": null,
      "startup_time_ms": null,
      "error_code": null
    },
    {
      "mib": 63,
      "total_upload": "64512.15 KiB",
      "deploy_code": null,
      "startup_time_ms": null,
      "error_code": null
    },
    {
      "mib": 65,
      "total_upload": "66560.15 KiB",
      "deploy_code": null,
      "startup_time_ms": null,
      "error_code": null
    }
  ]
}
```

## cron (20261201T092146Z-b7b74b)

File: `results/local/2026-12-01/cron-20261201T092146Z-b7b74b.jsonl`

```json
{
  "results": [
    {
      "probe_worker_crons": 4,
      "account_total": 5,
      "code": 0,
      "error_code": null
    },
    {
      "probe_worker_crons": 5,
      "account_total": 6,
      "code": 0,
      "error_code": null
    }
  ]
}
```

