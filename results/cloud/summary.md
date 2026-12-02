# Results (cloud)

Code: 2f5b03fb3ee47f79, 90689404876c608c, 8d50b8012da406b9, 1fe9693acfdde33f. Runs: 423. Generated 2026-12-02T01:16:16.564Z.

## ladder-cpu (20261201T094946Z-79d8af)

File: `results/cloud/2026-12-01/ladder-cpu-20261201T094946Z-79d8af.jsonl`

| phase, value | n | HTTP outcomes | tail outcomes | CPU ms (min / median / max, tail) |
| --- | ---: | --- | --- | --- |
| ladder 1 | 10 | {"http200":10} | {"ok":8} | 3 / 3 / 18 |
| ladder 2 | 10 | {"http200":10} | {"ok":5} | 6 / 7 / 8 |
| ladder 4 | 10 | {"http200":10} | {"ok":2} | 12 / 13 / 13 |
| ladder 8 | 10 | {"http200":10} | {"ok":4} | 4 / 26 / 36 |
| ladder 16 | 10 | {"http200":10} | {"ok":4} | 5 / 58 / 73 |
| ladder 32 | 10 | {"http200":10} | {"ok":4} | 104 / 134 / 168 |
| ladder 64 | 10 | {"http200":3,"cf1102":7} | {"ok":2,"exceededCpu":3} | 10 / 10 / 205 |
| ladder 128 | 10 | {"http200":2,"cf1102":8} | {"ok":1,"exceededCpu":2} | 10 / 10 / 439 |
| ladder 256 | 10 | {"cf1102":7,"http200":3} | {"exceededCpu":3,"ok":3} | 10 / 45 / 788 |
| ladder 384 | 10 | {"cf1102":10} | {"exceededCpu":3} | 10 / 10 / 462 |
| ladder 512 | 10 | {"cf1102":10} | {"exceededCpu":5} | 10 / 10 / 697 |
| ladder 768 | 10 | {"cf1102":10} | {"exceededCpu":4} | 10 / 10 / 10 |
| ladder 1024 | 10 | {"cf1102":10} | {"exceededCpu":1} | 10 / 10 / 10 |
| ladder 1536 | 10 | {"cf1102":9,"http200":1} | {"exceededCpu":5,"ok":1} | 10 / 10 / 264 |
| ladder 2048 | 10 | {"cf1102":10} | {"exceededCpu":2} | 10 / 10 / 10 |

## ladder-pbkdf2 (20261201T095044Z-419ce2)

File: `results/cloud/2026-12-01/ladder-pbkdf2-20261201T095044Z-419ce2.jsonl`

| phase, value | n | HTTP outcomes | tail outcomes | CPU ms (min / median / max, tail) |
| --- | ---: | --- | --- | --- |
| ladder 10000 | 10 | {"http200":10} | {"ok":10} | 2 / 2 / 2 |
| ladder 25000 | 10 | {"http200":10} | {"ok":1} | 10 / 10 / 10 |
| ladder 50000 | 10 | {"http200":10} | {"ok":4} | 10 / 13 / 16 |
| ladder 75000 | 10 | {"http200":10} | {"ok":3} | 15 / 16 / 16 |
| ladder 100000 | 10 | {"http200":10} | {"ok":4} | 20 / 22 / 36 |

## ladder-unfurl (20261201T095101Z-839865)

File: `results/cloud/2026-12-01/ladder-unfurl-20261201T095101Z-839865.jsonl`

| phase, value | n | HTTP outcomes | tail outcomes | CPU ms (min / median / max, tail) |
| --- | ---: | --- | --- | --- |
| ladder 50 | 10 | {"http200":10} | {"ok":10} | 0 / 1 / 2 |
| ladder 200 | 10 | {"http200":10} | {"ok":1} | 1 / 1 / 1 |
| ladder 500 | 10 | {"http200":10} | {"ok":1} | 2 / 2 / 2 |
| ladder 1000 | 10 | {"http200":10} | {"ok":4} | 1 / 1 / 1 |
| ladder 2000 | 10 | {"http200":10} | {"ok":3} | 2 / 2 / 2 |
| ladder 5000 | 10 | {"http200":10} | {"ok":4} | 4 / 10 / 10 |

## ladder-memory (20261201T095122Z-abeae3)

File: `results/cloud/2026-12-01/ladder-memory-20261201T095122Z-abeae3.jsonl`

| phase, value | n | HTTP outcomes | tail outcomes | CPU ms (min / median / max, tail) |
| --- | ---: | --- | --- | --- |
| ladder 32 | 10 | {"http200":10} | {"ok":10} | 30 / 37 / 45 |
| ladder 64 | 10 | {"http200":4,"cf1102":6} | {"ok":1} | 69 / 69 / 69 |
| ladder 96 | 10 | {"cf1102":10} | {"exceededCpu":3} | 10 / 10 / 10 |
| ladder 104 | 10 | {"cf1102":10} | {"exceededCpu":3} | 10 / 10 / 10 |
| ladder 112 | 10 | {"cf1102":10} | {"exceededCpu":5} | 10 / 10 / 10 |
| ladder 120 | 10 | {"cf1102":10} | {"exceededCpu":2} | 10 / 10 / 10 |
| ladder 128 | 10 | {"cf1102":10} | {"exceededCpu":4} | 10 / 10 / 10 |
| ladder 140 | 10 | {"cf1102":10} | {"exceededCpu":3} | 10 / 10 / 10 |
| ladder 200 | 10 | {"cf1102":10} | {"exceededCpu":4} | 10 / 10 / 10 |

## ladder-wait (20261201T095154Z-6eac0f)

File: `results/cloud/2026-12-01/ladder-wait-20261201T095154Z-6eac0f.jsonl`

| phase, value | n | HTTP outcomes | tail outcomes | CPU ms (min / median / max, tail) |
| --- | ---: | --- | --- | --- |
| ladder 100 | 3 | {"http200":3} | {"ok":3} | 0 / 0 / 1 |
| ladder 2000 | 3 | {"http200":3} | {"ok":3} | 0 / 0 / 0 |

## subrequests (20261201T095203Z-c73ad8)

File: `results/cloud/2026-12-01/subrequests-20261201T095203Z-c73ad8.jsonl`

```json
{
  "summary": {
    "fetch:49": [
      {
        "completed": 49,
        "error": null,
        "target_hits": 49,
        "outcome": "http200"
      },
      {
        "completed": 49,
        "error": null,
        "target_hits": 49,
        "outcome": "http200"
      },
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
      },
      {
        "completed": 50,
        "error": null,
        "target_hits": 50,
        "outcome": "http200"
      },
      {
        "completed": 50,
        "error": null,
        "target_hits": 50,
        "outcome": "http200"
      }
    ],
    "fetch:51": [
      {
        "completed": 50,
        "error": "Too many subrequests by single Worker invocation. To configure this limit, refer to https://developers.cloudflare.com/workers/wrangler/configuration/#limits",
        "target_hits": 50,
        "outcome": "app_error"
      },
      {
        "completed": 50,
        "error": "Too many subrequests by single Worker invocation. To configure this limit, refer to https://developers.cloudflare.com/workers/wrangler/configuration/#limits",
        "target_hits": 50,
        "outcome": "app_error"
      },
      {
        "completed": 50,
        "error": "Too many subrequests by single Worker invocation. To configure this limit, refer to https://developers.cloudflare.com/workers/wrangler/configuration/#limits",
        "target_hits": 50,
        "outcome": "app_error"
      }
    ],
    "fetch:60": [
      {
        "completed": 50,
        "error": "Too many subrequests by single Worker invocation. To configure this limit, refer to https://developers.cloudflare.com/workers/wrangler/configuration/#limits",
        "target_hits": 50,
        "outcome": "app_error"
      },
      {
        "completed": 50,
        "error": "Too many subrequests by single Worker invocation. To configure this limit, refer to https://developers.cloudflare.com/workers/wrangler/configuration/#limits",
        "target_hits": 50,
        "outcome": "app_error"
      },
      {
        "completed": 50,
        "error": "Too many subrequests by single Worker invocation. To configure this limit, refer to https://developers.cloudflare.com/workers/wrangler/configuration/#limits",
        "target_hits": 50,
        "outcome": "app_error"
      }
    ],
    "d1:49": [
      {
        "completed": 49,
        "error": null,
        "target_hits": 0,
        "outcome": "http200"
      },
      {
        "completed": 49,
        "error": null,
        "target_hits": 0,
        "outcome": "http200"
      },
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
      },
      {
        "completed": 50,
        "error": null,
        "target_hits": 0,
        "outcome": "http200"
      },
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
      },
      {
        "completed": 51,
        "error": null,
        "target_hits": 0,
        "outcome": "http200"
      },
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
      },
      {
        "completed": 20,
        "error": null,
        "target_hits": 0,
        "outcome": "http200"
      },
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
      },
      {
        "completed": 60,
        "error": null,
        "target_hits": 40,
        "outcome": "http200"
      },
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
      },
      {
        "completed": 60,
        "error": null,
        "target_hits": 20,
        "outcome": "http200"
      },
      {
        "completed": 60,
        "error": null,
        "target_hits": 20,
        "outcome": "http200"
      }
    ],
    "kv:999": [
      {
        "completed": null,
        "error": null,
        "target_hits": 0,
        "outcome": "cf1102"
      },
      {
        "completed": null,
        "error": null,
        "target_hits": 0,
        "outcome": "cf1102"
      },
      {
        "completed": null,
        "error": null,
        "target_hits": 0,
        "outcome": "cf1102"
      }
    ],
    "kv:1000": [
      {
        "completed": null,
        "error": null,
        "target_hits": 0,
        "outcome": "cf1102"
      },
      {
        "completed": null,
        "error": null,
        "target_hits": 0,
        "outcome": "cf1102"
      },
      {
        "completed": null,
        "error": null,
        "target_hits": 0,
        "outcome": "cf1102"
      }
    ],
    "kv:1001": [
      {
        "completed": null,
        "error": null,
        "target_hits": 0,
        "outcome": "cf1102"
      },
      {
        "completed": null,
        "error": null,
        "target_hits": 0,
        "outcome": "cf1102"
      },
      {
        "completed": null,
        "error": null,
        "target_hits": 0,
        "outcome": "cf1102"
      }
    ],
    "kvbulk:60": [
      {

```

## cron (20261201T100251Z-06de7c)

File: `results/cloud/2026-12-01/cron-20261201T100251Z-06de7c.jsonl`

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
      "code": 1,
      "error_code": "10072"
    }
  ]
}
```

## size (20261201T100349Z-d9a5f2)

File: `results/cloud/2026-12-01/size-20261201T100349Z-d9a5f2.jsonl`

```json
{
  "results": [
    {
      "mib": 1,
      "sourcemaps": "default",
      "total_upload": "1024.15 KiB",
      "deploy_code": 0,
      "startup_time_ms": null,
      "error_code": null
    },
    {
      "mib": 16,
      "sourcemaps": "default",
      "total_upload": "16384.15 KiB",
      "deploy_code": 0,
      "startup_time_ms": null,
      "error_code": null
    },
    {
      "mib": 20,
      "sourcemaps": "default",
      "total_upload": "20480.15 KiB",
      "deploy_code": 1,
      "startup_time_ms": null,
      "error_code": "10021"
    },
    {
      "mib": 24,
      "sourcemaps": "default",
      "total_upload": "24576.15 KiB",
      "deploy_code": 1,
      "startup_time_ms": null,
      "error_code": "10021"
    },
    {
      "mib": 32,
      "sourcemaps": "default",
      "total_upload": "32768.15 KiB",
      "deploy_code": 1,
      "startup_time_ms": null,
      "error_code": "10021"
    }
  ]
}
```

## size (20261201T100603Z-2617bc)

File: `results/cloud/2026-12-01/size-20261201T100603Z-2617bc.jsonl`

```json
{
  "results": [
    {
      "mib": 32,
      "sourcemaps": "off",
      "total_upload": "32768.12 KiB",
      "deploy_code": 0,
      "startup_time_ms": null,
      "error_code": null
    },
    {
      "mib": 48,
      "sourcemaps": "off",
      "total_upload": "49152.12 KiB",
      "deploy_code": 0,
      "startup_time_ms": null,
      "error_code": null
    },
    {
      "mib": 63,
      "sourcemaps": "off",
      "total_upload": "64512.12 KiB",
      "deploy_code": 0,
      "startup_time_ms": null,
      "error_code": null
    },
    {
      "mib": 65,
      "sourcemaps": "off",
      "total_upload": "66560.12 KiB",
      "deploy_code": 1,
      "startup_time_ms": null,
      "error_code": "10027"
    }
  ]
}
```

## subrequests (20261201T100748Z-69d1ab)

File: `results/cloud/2026-12-01/subrequests-20261201T100748Z-69d1ab.jsonl`

```json
{
  "summary": {
    "fetch:49": [
      {
        "completed": 49,
        "error": null,
        "target_hits": 49,
        "outcome": "http200"
      },
      {
        "completed": 49,
        "error": null,
        "target_hits": 49,
        "outcome": "http200"
      },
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
      },
      {
        "completed": 50,
        "error": null,
        "target_hits": 50,
        "outcome": "http200"
      },
      {
        "completed": 50,
        "error": null,
        "target_hits": 50,
        "outcome": "http200"
      }
    ],
    "fetch:51": [
      {
        "completed": 50,
        "error": "Too many subrequests by single Worker invocation. To configure this limit, refer to https://developers.cloudflare.com/workers/wrangler/configuration/#limits",
        "target_hits": 50,
        "outcome": "app_error"
      },
      {
        "completed": 50,
        "error": "Too many subrequests by single Worker invocation. To configure this limit, refer to https://developers.cloudflare.com/workers/wrangler/configuration/#limits",
        "target_hits": 50,
        "outcome": "app_error"
      },
      {
        "completed": 50,
        "error": "Too many subrequests by single Worker invocation. To configure this limit, refer to https://developers.cloudflare.com/workers/wrangler/configuration/#limits",
        "target_hits": 50,
        "outcome": "app_error"
      }
    ],
    "fetch:60": [
      {
        "completed": 50,
        "error": "Too many subrequests by single Worker invocation. To configure this limit, refer to https://developers.cloudflare.com/workers/wrangler/configuration/#limits",
        "target_hits": 50,
        "outcome": "app_error"
      },
      {
        "completed": 50,
        "error": "Too many subrequests by single Worker invocation. To configure this limit, refer to https://developers.cloudflare.com/workers/wrangler/configuration/#limits",
        "target_hits": 50,
        "outcome": "app_error"
      },
      {
        "completed": 50,
        "error": "Too many subrequests by single Worker invocation. To configure this limit, refer to https://developers.cloudflare.com/workers/wrangler/configuration/#limits",
        "target_hits": 50,
        "outcome": "app_error"
      }
    ],
    "d1:49": [
      {
        "completed": 49,
        "error": null,
        "target_hits": 0,
        "outcome": "http200"
      },
      {
        "completed": 49,
        "error": null,
        "target_hits": 0,
        "outcome": "http200"
      },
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
      },
      {
        "completed": 50,
        "error": null,
        "target_hits": 0,
        "outcome": "http200"
      },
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
      },
      {
        "completed": 51,
        "error": null,
        "target_hits": 0,
        "outcome": "http200"
      },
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
      },
      {
        "completed": 20,
        "error": null,
        "target_hits": 0,
        "outcome": "http200"
      },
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
      },
      {
        "completed": 60,
        "error": null,
        "target_hits": 40,
        "outcome": "http200"
      },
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
      },
      {
        "completed": 60,
        "error": null,
        "target_hits": 20,
        "outcome": "http200"
      },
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
      },
      {
        "completed": 999,
        "error": null,
        "target_hits": 0,
        "outcome": "http200"
      },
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
      },
      {
        "completed": 1000,
        "error": null,
        "target_hits": 0,
        "outcome": "http200"
      },
      {
        "completed": 1000,
        "error": null,
        "target_hits": 0,
        "outcome": "http200"
      }
    ],
    "kv:1001": [
      {
        "completed": 1000,
        "error": "Too many API requests by single Worker invocation. To configure this limit, refer to https://developers.cloudflare.com/workers/wrangler/configuration/#limits",
        "target_hits": 0,
        "outcome": "app_error"
      },
      {
        "completed": 1000,
        "error": "Too many API requests by single Worker invocation. To configu
```

## size (20261201T100845Z-0f0bb9)

File: `results/cloud/2026-12-01/size-20261201T100845Z-0f0bb9.jsonl`

```json
{
  "results": [
    {
      "mib": 16,
      "sourcemaps": "on",
      "total_upload": "16384.15 KiB",
      "deploy_code": 0,
      "startup_time_ms": null,
      "error_code": null
    }
  ]
}
```

## kv-same-key (20261201T101106Z-2285df)

File: `results/cloud/2026-12-01/kv-same-key-20261201T101106Z-2285df.jsonl`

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
      "completed": 1,
      "error": "KV PUT failed: 429 Too Many Requests"
    },
    {
      "completed": 0,
      "error": "KV PUT failed: 429 Too Many Requests"
    },
    {
      "completed": 0,
      "error": "KV PUT failed: 429 Too Many Requests"
    }
  ]
}
```

## kv-writes (20261201T101108Z-d09f10)

File: `results/cloud/2026-12-01/kv-writes-20261201T101108Z-d09f10.jsonl`

```json
{
  "documented_limit": 1000,
  "this_run_keys": 6700,
  "this_run_operations": 6700,
  "calls": 72,
  "bulkPhase": null,
  "firstError": {
    "keys": 6700,
    "ops": 6700,
    "calls": 68,
    "bulk": false,
    "ts": "2026-12-01T10:18:42.967Z",
    "outcome": "app_error",
    "error": {
      "name": "Error",
      "message": "KV put() limit exceeded for the day."
    },
    "body_head": null
  },
  "note": "Counts only this run; add earlier usage from scripts/analytics.mjs before comparing with the limit."
}
```

## subrequests (20261201T101126Z-a05f3c)

File: `results/cloud/2026-12-01/subrequests-20261201T101126Z-a05f3c.jsonl`

```json
{
  "summary": {
    "d1:100": [
      {
        "completed": 100,
        "error": null,
        "target_hits": 0,
        "outcome": "http200"
      },
      {
        "completed": 100,
        "error": null,
        "target_hits": 0,
        "outcome": "http200"
      }
    ],
    "d1:1000": [
      {
        "completed": 1000,
        "error": null,
        "target_hits": 0,
        "outcome": "http200"
      },
      {
        "completed": 1000,
        "error": null,
        "target_hits": 0,
        "outcome": "http200"
      }
    ],
    "d1:1001": [
      {
        "completed": 1000,
        "error": "Too many API requests by single Worker invocation. To configure this limit, refer to https://developers.cloudflare.com/workers/wrangler/configuration/#limits",
        "target_hits": 0,
        "outcome": "app_error"
      },
      {
        "completed": 1000,
        "error": "Too many API requests by single Worker invocation. To configure this limit, refer to https://developers.cloudflare.com/workers/wrangler/configuration/#limits",
        "target_hits": 0,
        "outcome": "app_error"
      }
    ],
    "kv:500,d1:501": [
      {
        "completed": null,
        "error": null,
        "target_hits": 0,
        "outcome": "cf1102"
      },
      {
        "completed": null,
        "error": null,
        "target_hits": 0,
        "outcome": "cf1102"
      }
    ],
    "d1:500,kv:501": [
      {
        "completed": null,
        "error": null,
        "target_hits": 0,
        "outcome": "cf1102"
      },
      {
        "completed": null,
        "error": null,
        "target_hits": 0,
        "outcome": "cf1102"
      }
    ],
    "fetch:50,d1:950": [
      {
        "completed": null,
        "error": null,
        "target_hits": 29,
        "outcome": "cf1102"
      },
      {
        "completed": null,
        "error": null,
        "target_hits": 27,
        "outcome": "cf1102"
      }
    ]
  }
}
```

## kv-lists (20261201T101844Z-4c5f38)

File: `results/cloud/2026-12-01/kv-lists-20261201T101844Z-4c5f38.jsonl` (INCOMPLETE: no run_end)

```json
null
```

## kv-reads (20261201T101912Z-3adc0e)

File: `results/cloud/2026-12-01/kv-reads-20261201T101912Z-3adc0e.jsonl`

```json
{
  "documented_limit": 100000,
  "this_run_keys": 171000,
  "this_run_operations": 22500,
  "calls": 176,
  "bulkPhase": {
    "keys": 150000,
    "ops": 1500,
    "refused": false
  },
  "firstError": {
    "keys": 171000,
    "ops": 22500,
    "calls": 172,
    "bulk": false,
    "ts": "2026-12-01T10:24:00.815Z",
    "outcome": "cf1102",
    "error": null,
    "body_head": "<!DOCTYPE html>\n<!--[if lt IE 7]> <html class=\"no-js ie6 oldie\" lang=\"en-US\"> <![endif]-->\n<!--[if IE 7]>    <html class=\"no-js ie7 oldie\" lang=\"en-US\"> <![endif]-->\n<!--[if IE 8]>    <html class=\"no-js ie8 oldie\" lang=\"en-US\"> <![endif]-->\n<!--[if gt IE 8]><!--> <html class=\"no-js\" lang=\"en-US\"> <!"
  },
  "note": "Counts only this run; add earlier usage from scripts/analytics.mjs before comparing with the limit."
}
```

## d1-index (20261201T102406Z-fb1154)

File: `results/cloud/2026-12-01/d1-index-20261201T102406Z-fb1154.jsonl`

```json
{
  "rows": 1000,
  "rowsWrittenPlain": 1000,
  "rowsWrittenIndexed": 2000
}
```

## d1-virtual (20261201T102407Z-d97781)

File: `results/cloud/2026-12-01/d1-virtual-20261201T102407Z-d97781.jsonl`

```json
{
  "cteRows": 100000,
  "cteRowsRead": 100001,
  "labRowsScanRowsRead": 1000
}
```

## d1-storage (20261201T102408Z-752887)

File: `results/cloud/2026-12-01/d1-storage-20261201T102408Z-752887.jsonl`

```json
{
  "last_ok_size_bytes": 495128576,
  "calls": 29,
  "firstError": {
    "size_before": 495128576,
    "calls": 27,
    "outcome": "app_error",
    "error": {
      "name": "Error",
      "message": "D1_ERROR: Exceeded maximum DB size"
    },
    "body_head": null
  },
  "after": {
    "ok": true,
    "route": "d1/storage-check",
    "select": {
      "ok": true,
      "sizeAfter": 495128576,
      "results": [
        {
          "n": 260
        }
      ]
    },
    "insertSmall": {
      "ok": true,
      "sizeAfter": 495128576,
      "results": []
    },
    "deleteOne": {
      "ok": true,
      "sizeAfter": 495128576,
      "results": []
    },
    "d1": {
      "queries": 3,
      "rowsRead": 262,
      "rowsWritten": 2
    }
  }
}
```

## d1-seed (20261201T102424Z-13244f)

File: `results/cloud/2026-12-01/d1-seed-20261201T102424Z-13244f.jsonl`

```json
{
  "written": 50000
}
```

## d1-reads (20261201T102426Z-5e2fcd)

File: `results/cloud/2026-12-01/d1-reads-20261201T102426Z-5e2fcd.jsonl` (INCOMPLETE: no run_end)

```json
null
```

## d1-writes (20261201T102538Z-e8023c)

File: `results/cloud/2026-12-01/d1-writes-20261201T102538Z-e8023c.jsonl` (INCOMPLETE: no run_end)

```json
null
```

## check-slow (20261201T102736Z-3fb488)

File: `results/cloud/2026-12-01/check-slow-20261201T102736Z-3fb488.jsonl`

```json
{
  "results": {
    "/lab/kv/read?n=1&prefix=w0": {
      "outcome": "app_error",
      "error": "KV get() limit exceeded for the day."
    },
    "/lab/kv/list?n=1&prefix=w0": {
      "outcome": "app_error",
      "error": "KV list() limit exceeded for the day."
    },
    "/lab/kv/write?n=1&prefix=slow1": {
      "outcome": "app_error",
      "error": "KV put() limit exceeded for the day."
    },
    "/lab/d1/virtual?rows=1": {
      "outcome": "http200",
      "error": null
    },
    "/lab/d1/write?rows=1": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-slow (20261201T102821Z-d74da0)

File: `results/cloud/2026-12-01/check-slow-20261201T102821Z-d74da0.jsonl`

```json
{
  "results": {
    "/lab/kv/read?n=1&prefix=w0": {
      "outcome": "app_error",
      "error": "KV get() limit exceeded for the day."
    },
    "/lab/kv/list?n=1&prefix=w0": {
      "outcome": "app_error",
      "error": "KV list() limit exceeded for the day."
    },
    "/lab/kv/write?n=1&prefix=slow2": {
      "outcome": "app_error",
      "error": "KV put() limit exceeded for the day."
    },
    "/lab/d1/virtual?rows=1": {
      "outcome": "http200",
      "error": null
    },
    "/lab/d1/write?rows=1": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-slow (20261201T102907Z-47bf86)

File: `results/cloud/2026-12-01/check-slow-20261201T102907Z-47bf86.jsonl`

```json
{
  "results": {
    "/lab/kv/read?n=1&prefix=w0": {
      "outcome": "app_error",
      "error": "KV get() limit exceeded for the day."
    },
    "/lab/kv/list?n=1&prefix=w0": {
      "outcome": "app_error",
      "error": "KV list() limit exceeded for the day."
    },
    "/lab/kv/write?n=1&prefix=slow3": {
      "outcome": "app_error",
      "error": "KV put() limit exceeded for the day."
    },
    "/lab/d1/virtual?rows=1": {
      "outcome": "http200",
      "error": null
    },
    "/lab/d1/write?rows=1": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-slow (20261201T102953Z-291e87)

File: `results/cloud/2026-12-01/check-slow-20261201T102953Z-291e87.jsonl`

```json
{
  "results": {
    "/lab/kv/read?n=1&prefix=w0": {
      "outcome": "app_error",
      "error": "KV get() limit exceeded for the day."
    },
    "/lab/kv/list?n=1&prefix=w0": {
      "outcome": "app_error",
      "error": "KV list() limit exceeded for the day."
    },
    "/lab/kv/write?n=1&prefix=slow4": {
      "outcome": "app_error",
      "error": "KV put() limit exceeded for the day."
    },
    "/lab/d1/virtual?rows=1": {
      "outcome": "http200",
      "error": null
    },
    "/lab/d1/write?rows=1": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-slow (20261201T103038Z-e4adaf)

File: `results/cloud/2026-12-01/check-slow-20261201T103038Z-e4adaf.jsonl`

```json
{
  "results": {
    "/lab/kv/read?n=1&prefix=w0": {
      "outcome": "app_error",
      "error": "KV get() limit exceeded for the day."
    },
    "/lab/kv/list?n=1&prefix=w0": {
      "outcome": "app_error",
      "error": "KV list() limit exceeded for the day."
    },
    "/lab/kv/write?n=1&prefix=slow5": {
      "outcome": "app_error",
      "error": "KV put() limit exceeded for the day."
    },
    "/lab/d1/virtual?rows=1": {
      "outcome": "http200",
      "error": null
    },
    "/lab/d1/write?rows=1": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-slow (20261201T103124Z-4bd539)

File: `results/cloud/2026-12-01/check-slow-20261201T103124Z-4bd539.jsonl`

```json
{
  "results": {
    "/lab/kv/read?n=1&prefix=w0": {
      "outcome": "app_error",
      "error": "KV get() limit exceeded for the day."
    },
    "/lab/kv/list?n=1&prefix=w0": {
      "outcome": "app_error",
      "error": "KV list() limit exceeded for the day."
    },
    "/lab/kv/write?n=1&prefix=slow6": {
      "outcome": "app_error",
      "error": "KV put() limit exceeded for the day."
    },
    "/lab/d1/virtual?rows=1": {
      "outcome": "http200",
      "error": null
    },
    "/lab/d1/write?rows=1": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-slow (20261201T103210Z-7a932c)

File: `results/cloud/2026-12-01/check-slow-20261201T103210Z-7a932c.jsonl`

```json
{
  "results": {
    "/lab/kv/read?n=1&prefix=w0": {
      "outcome": "app_error",
      "error": "KV get() limit exceeded for the day."
    },
    "/lab/kv/list?n=1&prefix=w0": {
      "outcome": "app_error",
      "error": "KV list() limit exceeded for the day."
    },
    "/lab/kv/write?n=1&prefix=slow7": {
      "outcome": "app_error",
      "error": "KV put() limit exceeded for the day."
    },
    "/lab/d1/virtual?rows=1": {
      "outcome": "http200",
      "error": null
    },
    "/lab/d1/write?rows=1": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-slow (20261201T103256Z-6caaa9)

File: `results/cloud/2026-12-01/check-slow-20261201T103256Z-6caaa9.jsonl`

```json
{
  "results": {
    "/lab/kv/read?n=1&prefix=w0": {
      "outcome": "app_error",
      "error": "KV get() limit exceeded for the day."
    },
    "/lab/kv/list?n=1&prefix=w0": {
      "outcome": "app_error",
      "error": "KV list() limit exceeded for the day."
    },
    "/lab/kv/write?n=1&prefix=slow8": {
      "outcome": "app_error",
      "error": "KV put() limit exceeded for the day."
    },
    "/lab/d1/virtual?rows=1": {
      "outcome": "http200",
      "error": null
    },
    "/lab/d1/write?rows=1": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-slow (20261201T103341Z-913463)

File: `results/cloud/2026-12-01/check-slow-20261201T103341Z-913463.jsonl`

```json
{
  "results": {
    "/lab/kv/read?n=1&prefix=w0": {
      "outcome": "app_error",
      "error": "KV get() limit exceeded for the day."
    },
    "/lab/kv/list?n=1&prefix=w0": {
      "outcome": "app_error",
      "error": "KV list() limit exceeded for the day."
    },
    "/lab/kv/write?n=1&prefix=slow9": {
      "outcome": "app_error",
      "error": "KV put() limit exceeded for the day."
    },
    "/lab/d1/virtual?rows=1": {
      "outcome": "http200",
      "error": null
    },
    "/lab/d1/write?rows=1": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-slow (20261201T103427Z-a0c483)

File: `results/cloud/2026-12-01/check-slow-20261201T103427Z-a0c483.jsonl`

```json
{
  "results": {
    "/lab/kv/read?n=1&prefix=w0": {
      "outcome": "app_error",
      "error": "KV get() limit exceeded for the day."
    },
    "/lab/kv/list?n=1&prefix=w0": {
      "outcome": "app_error",
      "error": "KV list() limit exceeded for the day."
    },
    "/lab/kv/write?n=1&prefix=slow10": {
      "outcome": "app_error",
      "error": "KV put() limit exceeded for the day."
    },
    "/lab/d1/virtual?rows=1": {
      "outcome": "http200",
      "error": null
    },
    "/lab/d1/write?rows=1": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-slow (20261201T103513Z-a9a266)

File: `results/cloud/2026-12-01/check-slow-20261201T103513Z-a9a266.jsonl`

```json
{
  "results": {
    "/lab/kv/read?n=1&prefix=w0": {
      "outcome": "app_error",
      "error": "KV get() limit exceeded for the day."
    },
    "/lab/kv/list?n=1&prefix=w0": {
      "outcome": "app_error",
      "error": "KV list() limit exceeded for the day."
    },
    "/lab/kv/write?n=1&prefix=slow11": {
      "outcome": "app_error",
      "error": "KV put() limit exceeded for the day."
    },
    "/lab/d1/virtual?rows=1": {
      "outcome": "http200",
      "error": null
    },
    "/lab/d1/write?rows=1": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-slow (20261201T103558Z-5c562b)

File: `results/cloud/2026-12-01/check-slow-20261201T103558Z-5c562b.jsonl`

```json
{
  "results": {
    "/lab/kv/read?n=1&prefix=w0": {
      "outcome": "app_error",
      "error": "KV get() limit exceeded for the day."
    },
    "/lab/kv/list?n=1&prefix=w0": {
      "outcome": "app_error",
      "error": "KV list() limit exceeded for the day."
    },
    "/lab/kv/write?n=1&prefix=slow12": {
      "outcome": "app_error",
      "error": "KV put() limit exceeded for the day."
    },
    "/lab/d1/virtual?rows=1": {
      "outcome": "http200",
      "error": null
    },
    "/lab/d1/write?rows=1": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-slow (20261201T103644Z-8d84c3)

File: `results/cloud/2026-12-01/check-slow-20261201T103644Z-8d84c3.jsonl`

```json
{
  "results": {
    "/lab/kv/read?n=1&prefix=w0": {
      "outcome": "app_error",
      "error": "KV get() limit exceeded for the day."
    },
    "/lab/kv/list?n=1&prefix=w0": {
      "outcome": "app_error",
      "error": "KV list() limit exceeded for the day."
    },
    "/lab/kv/write?n=1&prefix=slow13": {
      "outcome": "app_error",
      "error": "KV put() limit exceeded for the day."
    },
    "/lab/d1/virtual?rows=1": {
      "outcome": "http200",
      "error": null
    },
    "/lab/d1/write?rows=1": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-slow (20261201T103730Z-f02513)

File: `results/cloud/2026-12-01/check-slow-20261201T103730Z-f02513.jsonl`

```json
{
  "results": {
    "/lab/kv/read?n=1&prefix=w0": {
      "outcome": "app_error",
      "error": "KV get() limit exceeded for the day."
    },
    "/lab/kv/list?n=1&prefix=w0": {
      "outcome": "app_error",
      "error": "KV list() limit exceeded for the day."
    },
    "/lab/kv/write?n=1&prefix=slow14": {
      "outcome": "app_error",
      "error": "KV put() limit exceeded for the day."
    },
    "/lab/d1/virtual?rows=1": {
      "outcome": "http200",
      "error": null
    },
    "/lab/d1/write?rows=1": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-slow (20261201T103815Z-4fb740)

File: `results/cloud/2026-12-01/check-slow-20261201T103815Z-4fb740.jsonl`

```json
{
  "results": {
    "/lab/kv/read?n=1&prefix=w0": {
      "outcome": "app_error",
      "error": "KV get() limit exceeded for the day."
    },
    "/lab/kv/list?n=1&prefix=w0": {
      "outcome": "app_error",
      "error": "KV list() limit exceeded for the day."
    },
    "/lab/kv/write?n=1&prefix=slow15": {
      "outcome": "app_error",
      "error": "KV put() limit exceeded for the day."
    },
    "/lab/d1/virtual?rows=1": {
      "outcome": "http200",
      "error": null
    },
    "/lab/d1/write?rows=1": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-slow (20261201T103901Z-bf10f7)

File: `results/cloud/2026-12-01/check-slow-20261201T103901Z-bf10f7.jsonl`

```json
{
  "results": {
    "/lab/kv/read?n=1&prefix=w0": {
      "outcome": "app_error",
      "error": "KV get() limit exceeded for the day."
    },
    "/lab/kv/list?n=1&prefix=w0": {
      "outcome": "app_error",
      "error": "KV list() limit exceeded for the day."
    },
    "/lab/kv/write?n=1&prefix=slow16": {
      "outcome": "app_error",
      "error": "KV put() limit exceeded for the day."
    },
    "/lab/d1/virtual?rows=1": {
      "outcome": "http200",
      "error": null
    },
    "/lab/d1/write?rows=1": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-slow (20261201T103947Z-9de501)

File: `results/cloud/2026-12-01/check-slow-20261201T103947Z-9de501.jsonl`

```json
{
  "results": {
    "/lab/kv/read?n=1&prefix=w0": {
      "outcome": "app_error",
      "error": "KV get() limit exceeded for the day."
    },
    "/lab/kv/list?n=1&prefix=w0": {
      "outcome": "app_error",
      "error": "KV list() limit exceeded for the day."
    },
    "/lab/kv/write?n=1&prefix=slow17": {
      "outcome": "app_error",
      "error": "KV put() limit exceeded for the day."
    },
    "/lab/d1/virtual?rows=1": {
      "outcome": "http200",
      "error": null
    },
    "/lab/d1/write?rows=1": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-slow (20261201T104033Z-d08342)

File: `results/cloud/2026-12-01/check-slow-20261201T104033Z-d08342.jsonl`

```json
{
  "results": {
    "/lab/kv/read?n=1&prefix=w0": {
      "outcome": "app_error",
      "error": "KV get() limit exceeded for the day."
    },
    "/lab/kv/list?n=1&prefix=w0": {
      "outcome": "app_error",
      "error": "KV list() limit exceeded for the day."
    },
    "/lab/kv/write?n=1&prefix=slow18": {
      "outcome": "app_error",
      "error": "KV put() limit exceeded for the day."
    },
    "/lab/d1/virtual?rows=1": {
      "outcome": "http200",
      "error": null
    },
    "/lab/d1/write?rows=1": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-slow (20261201T104118Z-521368)

File: `results/cloud/2026-12-01/check-slow-20261201T104118Z-521368.jsonl`

```json
{
  "results": {
    "/lab/kv/read?n=1&prefix=w0": {
      "outcome": "app_error",
      "error": "KV get() limit exceeded for the day."
    },
    "/lab/kv/list?n=1&prefix=w0": {
      "outcome": "app_error",
      "error": "KV list() limit exceeded for the day."
    },
    "/lab/kv/write?n=1&prefix=slow19": {
      "outcome": "app_error",
      "error": "KV put() limit exceeded for the day."
    },
    "/lab/d1/virtual?rows=1": {
      "outcome": "http200",
      "error": null
    },
    "/lab/d1/write?rows=1": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-slow (20261201T104204Z-d02652)

File: `results/cloud/2026-12-01/check-slow-20261201T104204Z-d02652.jsonl`

```json
{
  "results": {
    "/lab/kv/read?n=1&prefix=w0": {
      "outcome": "app_error",
      "error": "KV get() limit exceeded for the day."
    },
    "/lab/kv/list?n=1&prefix=w0": {
      "outcome": "app_error",
      "error": "KV list() limit exceeded for the day."
    },
    "/lab/kv/write?n=1&prefix=slow20": {
      "outcome": "app_error",
      "error": "KV put() limit exceeded for the day."
    },
    "/lab/d1/virtual?rows=1": {
      "outcome": "http200",
      "error": null
    },
    "/lab/d1/write?rows=1": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## ladder-memory (20261201T105250Z-53fd6a)

File: `results/cloud/2026-12-01/ladder-memory-20261201T105250Z-53fd6a.jsonl`

| phase, value | n | HTTP outcomes | tail outcomes | CPU ms (min / median / max, tail) |
| --- | ---: | --- | --- | --- |
| ladder 96 | 2 | {"http200":2} | {"ok":2} | 62 / 78 / 78 |
| ladder 104 | 2 | {"http200":2} | {"ok":2} | 127 / 181 / 181 |
| ladder 112 | 2 | {"http200":2} | {"ok":2} | 96 / 171 / 171 |
| ladder 120 | 2 | {"http200":2} | {"ok":2} | 150 / 172 / 172 |
| ladder 128 | 2 | {"http200":2} | {"ok":2} | 103 / 119 / 119 |
| ladder 140 | 2 | {"http200":2} | {"ok":2} | 101 / 178 / 178 |

## ladder-cpu (20261201T110328Z-e5e101)

File: `results/cloud/2026-12-01/ladder-cpu-20261201T110328Z-e5e101.jsonl`

| phase, value | n | HTTP outcomes | tail outcomes | CPU ms (min / median / max, tail) |
| --- | ---: | --- | --- | --- |
| ladder 2048 | 6 | {"cf1102":4,"http200":2} | {"exceededCpu":4,"ok":2} | 10 / 596 / 2020 |

## ladder-cpu (20261201T110345Z-0f0466)

File: `results/cloud/2026-12-01/ladder-cpu-20261201T110345Z-0f0466.jsonl`

| phase, value | n | HTTP outcomes | tail outcomes | CPU ms (min / median / max, tail) |
| --- | ---: | --- | --- | --- |
| ladder 2048 | 3 | {"http200":3} | {"ok":3} | 569 / 580 / 588 |

## ladder-cpu (20261201T110359Z-3d5825)

File: `results/cloud/2026-12-01/ladder-cpu-20261201T110359Z-3d5825.jsonl`

| phase, value | n | HTTP outcomes | tail outcomes | CPU ms (min / median / max, tail) |
| --- | ---: | --- | --- | --- |
| ladder 2048 | 1 | {"http200":1} | {"ok":1} | 1195 / 1195 / 1195 |

## ladder-cpu (20261201T110402Z-936612)

File: `results/cloud/2026-12-01/ladder-cpu-20261201T110402Z-936612.jsonl`

| phase, value | n | HTTP outcomes | tail outcomes | CPU ms (min / median / max, tail) |
| --- | ---: | --- | --- | --- |
| ladder 2048 | 3 | {"http200":3} | {"ok":3} | 586 / 924 / 968 |

## ladder-cpu (20261201T110506Z-df2de5)

File: `results/cloud/2026-12-01/ladder-cpu-20261201T110506Z-df2de5.jsonl`

| phase, value | n | HTTP outcomes | tail outcomes | CPU ms (min / median / max, tail) |
| --- | ---: | --- | --- | --- |
| ladder 2048 | 1 | {"http200":1} | {"ok":1} | 766 / 766 / 766 |

## ladder-cpu (20261201T110508Z-bdd300)

File: `results/cloud/2026-12-01/ladder-cpu-20261201T110508Z-bdd300.jsonl`

| phase, value | n | HTTP outcomes | tail outcomes | CPU ms (min / median / max, tail) |
| --- | ---: | --- | --- | --- |
| ladder 2048 | 3 | {"http200":3} | {"ok":3} | 556 / 564 / 565 |

## ladder-cpu (20261201T111012Z-d81141)

File: `results/cloud/2026-12-01/ladder-cpu-20261201T111012Z-d81141.jsonl`

| phase, value | n | HTTP outcomes | tail outcomes | CPU ms (min / median / max, tail) |
| --- | ---: | --- | --- | --- |
| ladder 2048 | 1 | {"cf1102":1} | {"exceededCpu":1} | 2020 / 2020 / 2020 |

## ladder-cpu (20261201T111015Z-edc929)

File: `results/cloud/2026-12-01/ladder-cpu-20261201T111015Z-edc929.jsonl`

| phase, value | n | HTTP outcomes | tail outcomes | CPU ms (min / median / max, tail) |
| --- | ---: | --- | --- | --- |
| ladder 2048 | 3 | {"http200":3} | {"ok":3} | 731 / 739 / 746 |

## ladder-cpu (20261201T111019Z-5449b5)

File: `results/cloud/2026-12-01/ladder-cpu-20261201T111019Z-5449b5.jsonl`

| phase, value | n | HTTP outcomes | tail outcomes | CPU ms (min / median / max, tail) |
| --- | ---: | --- | --- | --- |
| mixed-light 1 | 68 | {"http200":68} | {"ok":14} | 2 / 3 / 8 |
| mixed-heavy 2048 | 6 | {"cf1102":6} | {"exceededCpu":2} | 2066 / 2076 / 2076 |

## ladder-cpu (20261201T111033Z-bd2957)

File: `results/cloud/2026-12-01/ladder-cpu-20261201T111033Z-bd2957.jsonl`

| phase, value | n | HTTP outcomes | tail outcomes | CPU ms (min / median / max, tail) |
| --- | ---: | --- | --- | --- |
| ladder 2048 | 3 | {"http200":1,"cf1102":2} | {"ok":1,"exceededCpu":2} | 10 / 229 / 1079 |

## ladder-cpu (20261201T111037Z-0e7cb3)

File: `results/cloud/2026-12-01/ladder-cpu-20261201T111037Z-0e7cb3.jsonl`

| phase, value | n | HTTP outcomes | tail outcomes | CPU ms (min / median / max, tail) |
| --- | ---: | --- | --- | --- |
| mixed-light 1 | 343 | {"http200":343} | {"ok":56} | 3 / 3 / 16 |
| mixed-heavy 2048 | 6 | {"cf1102":6} | {"exceededCpu":2} | 306 / 2300 / 2300 |

## ladder-cpu (20261201T111127Z-4c686a)

File: `results/cloud/2026-12-01/ladder-cpu-20261201T111127Z-4c686a.jsonl`

| phase, value | n | HTTP outcomes | tail outcomes | CPU ms (min / median / max, tail) |
| --- | ---: | --- | --- | --- |
| ladder 2048 | 3 | {"cf1102":3} | {"exceededCpu":3} | 10 / 20 / 2010 |

## ladder-cpu (20261201T111132Z-930ecf)

File: `results/cloud/2026-12-01/ladder-cpu-20261201T111132Z-930ecf.jsonl`

| phase, value | n | HTTP outcomes | tail outcomes | CPU ms (min / median / max, tail) |
| --- | ---: | --- | --- | --- |
| mixed-light 1 | 1489 | {"http200":1489} | {"ok":188} | 0 / 2 / 6 |
| mixed-heavy 2048 | 7 | {"cf1102":5,"http200":2} | {"exceededCpu":5,"ok":2} | 570 / 1497 / 2048 |

## ladder-pbkdf2 (20261201T111637Z-e8fed1)

File: `results/cloud/2026-12-01/ladder-pbkdf2-20261201T111637Z-e8fed1.jsonl`

| phase, value | n | HTTP outcomes | tail outcomes | CPU ms (min / median / max, tail) |
| --- | ---: | --- | --- | --- |
| sustain 50000 | 287 | {"http200":236,"cf1102":51} | {"ok":236,"exceededCpu":51} | 10 / 16 / 32 |

## ladder-pbkdf2 (20261201T112337Z-19bfb5)

File: `results/cloud/2026-12-01/ladder-pbkdf2-20261201T112337Z-19bfb5.jsonl`

| phase, value | n | HTTP outcomes | tail outcomes | CPU ms (min / median / max, tail) |
| --- | ---: | --- | --- | --- |
| sustain 100000 | 287 | {"http200":138,"cf1102":149} | {"ok":138,"exceededCpu":149} | 10 / 10 / 58 |

## ladder-cpu (20261201T113038Z-fa3e27)

File: `results/cloud/2026-12-01/ladder-cpu-20261201T113038Z-fa3e27.jsonl`

| phase, value | n | HTTP outcomes | tail outcomes | CPU ms (min / median / max, tail) |
| --- | ---: | --- | --- | --- |
| sustain 8 | 291 | {"http200":291} | {"ok":291} | 3 / 3 / 8 |

## ladder-memory (20261201T114827Z-15c018)

File: `results/cloud/2026-12-01/ladder-memory-20261201T114827Z-15c018.jsonl`

| phase, value | n | HTTP outcomes | tail outcomes | CPU ms (min / median / max, tail) |
| --- | ---: | --- | --- | --- |
| ladder 160 | 1 | {"http200":1} | {"ok":1} | 184 / 184 / 184 |
| ladder 200 | 1 | {"http200":1} | {"ok":1} | 235 / 235 / 235 |
| ladder 256 | 1 | {"cf1102":1} | {"exceededMemory":1} | 180 / 180 / 180 |
| ladder 320 | 1 | {"cf1102":1} | {"exceededMemory":1} | 175 / 175 / 175 |
| ladder 400 | 1 | {"cf1102":1} | {} | no tail data |
| ladder 512 | 1 | {"cf1102":1} | {"exceededMemory":1} | 257 / 257 / 257 |

## check-late (20261201T114917Z-38cb2b)

File: `results/cloud/2026-12-01/check-late-20261201T114917Z-38cb2b.jsonl`

```json
{
  "results": {
    "/lab/kv/write?n=1&prefix=late": {
      "outcome": "app_error",
      "error": "KV put() limit exceeded for the day."
    },
    "/lab/kv/read?n=1&prefix=w0": {
      "outcome": "app_error",
      "error": "KV get() limit exceeded for the day."
    },
    "/lab/kv/list?n=1&prefix=w0": {
      "outcome": "app_error",
      "error": "KV list() limit exceeded for the day."
    },
    "/lab/d1/write?rows=1": {
      "outcome": "http200",
      "error": null
    },
    "/lab/d1/virtual?rows=1": {
      "outcome": "app_error",
      "error": "D1_ERROR: Your account has exceeded D1's free tier daily row read limit. Upgrade to a paid plan or wait until tomorrow (midnight UTC) to continue. See https://developers.cloudflare.com/d1/platform/limits/ for more details."
    },
    "/api/bookmarks": {
      "outcome": "cf1101",
      "error": null
    }
  }
}
```

## requests-daily (20261201T114918Z-5c1a45)

File: `results/cloud/2026-12-01/requests-daily-20261201T114918Z-5c1a45.jsonl`

```json
{
  "documented_limit": 100000,
  "sent": 120000,
  "totals": {
    "http200": 120000
  },
  "firstLimited": null,
  "seconds": 480,
  "note": "ok_before counts only this run. Earlier requests that UTC day (probes, cron runs) come from scripts/analytics.mjs."
}
```

## requests-watch (20261201T115721Z-f0b097)

File: `results/cloud/2026-12-01/requests-watch-20261201T115721Z-f0b097.jsonl`

```json
{}
```

## check-block-watch (20261201T120341Z-78c90f)

File: `results/cloud/2026-12-01/check-block-watch-20261201T120341Z-78c90f.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T120412Z-3499e1)

File: `results/cloud/2026-12-01/check-block-watch-20261201T120412Z-3499e1.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T120442Z-cb3c9e)

File: `results/cloud/2026-12-01/check-block-watch-20261201T120442Z-cb3c9e.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T120512Z-df299a)

File: `results/cloud/2026-12-01/check-block-watch-20261201T120512Z-df299a.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T120543Z-e74cbe)

File: `results/cloud/2026-12-01/check-block-watch-20261201T120543Z-e74cbe.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T120614Z-3cebc6)

File: `results/cloud/2026-12-01/check-block-watch-20261201T120614Z-3cebc6.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T120644Z-359231)

File: `results/cloud/2026-12-01/check-block-watch-20261201T120644Z-359231.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T120715Z-e23e98)

File: `results/cloud/2026-12-01/check-block-watch-20261201T120715Z-e23e98.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T120745Z-beb206)

File: `results/cloud/2026-12-01/check-block-watch-20261201T120745Z-beb206.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T120816Z-b94f26)

File: `results/cloud/2026-12-01/check-block-watch-20261201T120816Z-b94f26.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T120846Z-5ab912)

File: `results/cloud/2026-12-01/check-block-watch-20261201T120846Z-5ab912.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T120917Z-1727e3)

File: `results/cloud/2026-12-01/check-block-watch-20261201T120917Z-1727e3.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T120947Z-e76dcb)

File: `results/cloud/2026-12-01/check-block-watch-20261201T120947Z-e76dcb.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T121018Z-8b7769)

File: `results/cloud/2026-12-01/check-block-watch-20261201T121018Z-8b7769.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T121049Z-2b6058)

File: `results/cloud/2026-12-01/check-block-watch-20261201T121049Z-2b6058.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T121119Z-653254)

File: `results/cloud/2026-12-01/check-block-watch-20261201T121119Z-653254.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-after-burn (20261201T121121Z-1d2b81)

File: `results/cloud/2026-12-01/check-after-burn-20261201T121121Z-1d2b81.jsonl`

```json
{
  "results": {
    "/lab/d1/write?rows=1": {
      "outcome": "http200",
      "error": null
    },
    "/lab/d1/virtual?rows=1": {
      "outcome": "app_error",
      "error": "D1_ERROR: Your account has exceeded D1's free tier daily row read limit. Upgrade to a paid plan or wait until tomorrow (midnight UTC) to continue. See https://developers.cloudflare.com/d1/platform/limits/ for more details."
    },
    "/lab/kv/write?n=1&prefix=ab": {
      "outcome": "app_error",
      "error": "KV put() limit exceeded for the day."
    },
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T121150Z-22f43a)

File: `results/cloud/2026-12-01/check-block-watch-20261201T121150Z-22f43a.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T121220Z-94c38f)

File: `results/cloud/2026-12-01/check-block-watch-20261201T121220Z-94c38f.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T121250Z-b6c628)

File: `results/cloud/2026-12-01/check-block-watch-20261201T121250Z-b6c628.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T121321Z-8ca581)

File: `results/cloud/2026-12-01/check-block-watch-20261201T121321Z-8ca581.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T121351Z-622d1e)

File: `results/cloud/2026-12-01/check-block-watch-20261201T121351Z-622d1e.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T121422Z-e41d77)

File: `results/cloud/2026-12-01/check-block-watch-20261201T121422Z-e41d77.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T121452Z-360c43)

File: `results/cloud/2026-12-01/check-block-watch-20261201T121452Z-360c43.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T121522Z-ff0bd0)

File: `results/cloud/2026-12-01/check-block-watch-20261201T121522Z-ff0bd0.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T121553Z-7e2278)

File: `results/cloud/2026-12-01/check-block-watch-20261201T121553Z-7e2278.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T121623Z-2caaef)

File: `results/cloud/2026-12-01/check-block-watch-20261201T121623Z-2caaef.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T121654Z-1c17ac)

File: `results/cloud/2026-12-01/check-block-watch-20261201T121654Z-1c17ac.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T121724Z-e52fe2)

File: `results/cloud/2026-12-01/check-block-watch-20261201T121724Z-e52fe2.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T121755Z-f0002a)

File: `results/cloud/2026-12-01/check-block-watch-20261201T121755Z-f0002a.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T121825Z-d21639)

File: `results/cloud/2026-12-01/check-block-watch-20261201T121825Z-d21639.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T121855Z-887ac1)

File: `results/cloud/2026-12-01/check-block-watch-20261201T121855Z-887ac1.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T121926Z-2d6d81)

File: `results/cloud/2026-12-01/check-block-watch-20261201T121926Z-2d6d81.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T121956Z-0930a6)

File: `results/cloud/2026-12-01/check-block-watch-20261201T121956Z-0930a6.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T122027Z-85de33)

File: `results/cloud/2026-12-01/check-block-watch-20261201T122027Z-85de33.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T122058Z-4854af)

File: `results/cloud/2026-12-01/check-block-watch-20261201T122058Z-4854af.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T122128Z-eb2d7c)

File: `results/cloud/2026-12-01/check-block-watch-20261201T122128Z-eb2d7c.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T122159Z-1083fb)

File: `results/cloud/2026-12-01/check-block-watch-20261201T122159Z-1083fb.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T122229Z-a988a3)

File: `results/cloud/2026-12-01/check-block-watch-20261201T122229Z-a988a3.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T122259Z-454cde)

File: `results/cloud/2026-12-01/check-block-watch-20261201T122259Z-454cde.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T122330Z-3f4919)

File: `results/cloud/2026-12-01/check-block-watch-20261201T122330Z-3f4919.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T122401Z-294416)

File: `results/cloud/2026-12-01/check-block-watch-20261201T122401Z-294416.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T122431Z-8f2dd8)

File: `results/cloud/2026-12-01/check-block-watch-20261201T122431Z-8f2dd8.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T122502Z-385cd3)

File: `results/cloud/2026-12-01/check-block-watch-20261201T122502Z-385cd3.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T122532Z-da72bb)

File: `results/cloud/2026-12-01/check-block-watch-20261201T122532Z-da72bb.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T122603Z-4bbc4a)

File: `results/cloud/2026-12-01/check-block-watch-20261201T122603Z-4bbc4a.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T122633Z-0b292a)

File: `results/cloud/2026-12-01/check-block-watch-20261201T122633Z-0b292a.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T122704Z-8e1805)

File: `results/cloud/2026-12-01/check-block-watch-20261201T122704Z-8e1805.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T122734Z-b29dbf)

File: `results/cloud/2026-12-01/check-block-watch-20261201T122734Z-b29dbf.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T122805Z-f9be71)

File: `results/cloud/2026-12-01/check-block-watch-20261201T122805Z-f9be71.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T122835Z-ed2e18)

File: `results/cloud/2026-12-01/check-block-watch-20261201T122835Z-ed2e18.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T122905Z-4d6352)

File: `results/cloud/2026-12-01/check-block-watch-20261201T122905Z-4d6352.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T122936Z-40a699)

File: `results/cloud/2026-12-01/check-block-watch-20261201T122936Z-40a699.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T123006Z-b6731b)

File: `results/cloud/2026-12-01/check-block-watch-20261201T123006Z-b6731b.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T123037Z-7b02b1)

File: `results/cloud/2026-12-01/check-block-watch-20261201T123037Z-7b02b1.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T123107Z-b8ca32)

File: `results/cloud/2026-12-01/check-block-watch-20261201T123107Z-b8ca32.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T123137Z-5a5438)

File: `results/cloud/2026-12-01/check-block-watch-20261201T123137Z-5a5438.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T123208Z-9eb7fb)

File: `results/cloud/2026-12-01/check-block-watch-20261201T123208Z-9eb7fb.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T123238Z-42928a)

File: `results/cloud/2026-12-01/check-block-watch-20261201T123238Z-42928a.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T123309Z-b70e27)

File: `results/cloud/2026-12-01/check-block-watch-20261201T123309Z-b70e27.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T123339Z-fb2464)

File: `results/cloud/2026-12-01/check-block-watch-20261201T123339Z-fb2464.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T123410Z-3ea96f)

File: `results/cloud/2026-12-01/check-block-watch-20261201T123410Z-3ea96f.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T123440Z-90de3b)

File: `results/cloud/2026-12-01/check-block-watch-20261201T123440Z-90de3b.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T123510Z-9e71c7)

File: `results/cloud/2026-12-01/check-block-watch-20261201T123510Z-9e71c7.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T123541Z-9012c8)

File: `results/cloud/2026-12-01/check-block-watch-20261201T123541Z-9012c8.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T123611Z-446204)

File: `results/cloud/2026-12-01/check-block-watch-20261201T123611Z-446204.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T123642Z-241f86)

File: `results/cloud/2026-12-01/check-block-watch-20261201T123642Z-241f86.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T123712Z-6cc42b)

File: `results/cloud/2026-12-01/check-block-watch-20261201T123712Z-6cc42b.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T123743Z-adb9bc)

File: `results/cloud/2026-12-01/check-block-watch-20261201T123743Z-adb9bc.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T123813Z-c6e8cb)

File: `results/cloud/2026-12-01/check-block-watch-20261201T123813Z-c6e8cb.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T123843Z-fb6cb6)

File: `results/cloud/2026-12-01/check-block-watch-20261201T123843Z-fb6cb6.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T123914Z-225972)

File: `results/cloud/2026-12-01/check-block-watch-20261201T123914Z-225972.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T123944Z-c575ab)

File: `results/cloud/2026-12-01/check-block-watch-20261201T123944Z-c575ab.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T124015Z-76fd6f)

File: `results/cloud/2026-12-01/check-block-watch-20261201T124015Z-76fd6f.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T124045Z-06825b)

File: `results/cloud/2026-12-01/check-block-watch-20261201T124045Z-06825b.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T124116Z-769a92)

File: `results/cloud/2026-12-01/check-block-watch-20261201T124116Z-769a92.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T124146Z-ae59b5)

File: `results/cloud/2026-12-01/check-block-watch-20261201T124146Z-ae59b5.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T124216Z-315710)

File: `results/cloud/2026-12-01/check-block-watch-20261201T124216Z-315710.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T124247Z-e16586)

File: `results/cloud/2026-12-01/check-block-watch-20261201T124247Z-e16586.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T124317Z-281401)

File: `results/cloud/2026-12-01/check-block-watch-20261201T124317Z-281401.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T124348Z-c489a4)

File: `results/cloud/2026-12-01/check-block-watch-20261201T124348Z-c489a4.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T124418Z-e930cb)

File: `results/cloud/2026-12-01/check-block-watch-20261201T124418Z-e930cb.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T124448Z-14a2bd)

File: `results/cloud/2026-12-01/check-block-watch-20261201T124448Z-14a2bd.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T124519Z-dd05af)

File: `results/cloud/2026-12-01/check-block-watch-20261201T124519Z-dd05af.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T124549Z-7a3f65)

File: `results/cloud/2026-12-01/check-block-watch-20261201T124549Z-7a3f65.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T124619Z-cc6664)

File: `results/cloud/2026-12-01/check-block-watch-20261201T124619Z-cc6664.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T124650Z-177a66)

File: `results/cloud/2026-12-01/check-block-watch-20261201T124650Z-177a66.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T124720Z-112bac)

File: `results/cloud/2026-12-01/check-block-watch-20261201T124720Z-112bac.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T124751Z-dbe311)

File: `results/cloud/2026-12-01/check-block-watch-20261201T124751Z-dbe311.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T124821Z-f0c6ea)

File: `results/cloud/2026-12-01/check-block-watch-20261201T124821Z-f0c6ea.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T124851Z-0b74ee)

File: `results/cloud/2026-12-01/check-block-watch-20261201T124851Z-0b74ee.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T124921Z-3115b8)

File: `results/cloud/2026-12-01/check-block-watch-20261201T124921Z-3115b8.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T124952Z-9ac978)

File: `results/cloud/2026-12-01/check-block-watch-20261201T124952Z-9ac978.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T125022Z-c3f1e8)

File: `results/cloud/2026-12-01/check-block-watch-20261201T125022Z-c3f1e8.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T125053Z-cf831e)

File: `results/cloud/2026-12-01/check-block-watch-20261201T125053Z-cf831e.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T125123Z-d0e1d1)

File: `results/cloud/2026-12-01/check-block-watch-20261201T125123Z-d0e1d1.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T125154Z-59e6ba)

File: `results/cloud/2026-12-01/check-block-watch-20261201T125154Z-59e6ba.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T125224Z-6216d6)

File: `results/cloud/2026-12-01/check-block-watch-20261201T125224Z-6216d6.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T125255Z-5ba408)

File: `results/cloud/2026-12-01/check-block-watch-20261201T125255Z-5ba408.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T125325Z-e9c3ae)

File: `results/cloud/2026-12-01/check-block-watch-20261201T125325Z-e9c3ae.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T125356Z-31639f)

File: `results/cloud/2026-12-01/check-block-watch-20261201T125356Z-31639f.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T125426Z-715fe1)

File: `results/cloud/2026-12-01/check-block-watch-20261201T125426Z-715fe1.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T125456Z-254c10)

File: `results/cloud/2026-12-01/check-block-watch-20261201T125456Z-254c10.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T125527Z-5c7683)

File: `results/cloud/2026-12-01/check-block-watch-20261201T125527Z-5c7683.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T125557Z-a195a4)

File: `results/cloud/2026-12-01/check-block-watch-20261201T125557Z-a195a4.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T125628Z-24a1f6)

File: `results/cloud/2026-12-01/check-block-watch-20261201T125628Z-24a1f6.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T125658Z-41fc49)

File: `results/cloud/2026-12-01/check-block-watch-20261201T125658Z-41fc49.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T125728Z-6f1a27)

File: `results/cloud/2026-12-01/check-block-watch-20261201T125728Z-6f1a27.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T125759Z-7233c4)

File: `results/cloud/2026-12-01/check-block-watch-20261201T125759Z-7233c4.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T125829Z-35f767)

File: `results/cloud/2026-12-01/check-block-watch-20261201T125829Z-35f767.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T125859Z-c668a4)

File: `results/cloud/2026-12-01/check-block-watch-20261201T125859Z-c668a4.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T125930Z-b53066)

File: `results/cloud/2026-12-01/check-block-watch-20261201T125930Z-b53066.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T130000Z-df89b6)

File: `results/cloud/2026-12-01/check-block-watch-20261201T130000Z-df89b6.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T130031Z-f84c74)

File: `results/cloud/2026-12-01/check-block-watch-20261201T130031Z-f84c74.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T130101Z-876c09)

File: `results/cloud/2026-12-01/check-block-watch-20261201T130101Z-876c09.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T130132Z-3f2418)

File: `results/cloud/2026-12-01/check-block-watch-20261201T130132Z-3f2418.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T130202Z-265b5c)

File: `results/cloud/2026-12-01/check-block-watch-20261201T130202Z-265b5c.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T130233Z-9c88db)

File: `results/cloud/2026-12-01/check-block-watch-20261201T130233Z-9c88db.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T130303Z-cdd03f)

File: `results/cloud/2026-12-01/check-block-watch-20261201T130303Z-cdd03f.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T130334Z-7f2564)

File: `results/cloud/2026-12-01/check-block-watch-20261201T130334Z-7f2564.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T130404Z-b80d29)

File: `results/cloud/2026-12-01/check-block-watch-20261201T130404Z-b80d29.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T130435Z-844001)

File: `results/cloud/2026-12-01/check-block-watch-20261201T130435Z-844001.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T130505Z-da57f5)

File: `results/cloud/2026-12-01/check-block-watch-20261201T130505Z-da57f5.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T130536Z-e1a541)

File: `results/cloud/2026-12-01/check-block-watch-20261201T130536Z-e1a541.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T130606Z-afbd85)

File: `results/cloud/2026-12-01/check-block-watch-20261201T130606Z-afbd85.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T130637Z-b421fb)

File: `results/cloud/2026-12-01/check-block-watch-20261201T130637Z-b421fb.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T130707Z-04fe8a)

File: `results/cloud/2026-12-01/check-block-watch-20261201T130707Z-04fe8a.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T130738Z-5e852a)

File: `results/cloud/2026-12-01/check-block-watch-20261201T130738Z-5e852a.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T130808Z-d58dbd)

File: `results/cloud/2026-12-01/check-block-watch-20261201T130808Z-d58dbd.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T130839Z-b35c60)

File: `results/cloud/2026-12-01/check-block-watch-20261201T130839Z-b35c60.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T130909Z-fe713a)

File: `results/cloud/2026-12-01/check-block-watch-20261201T130909Z-fe713a.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T130940Z-36d773)

File: `results/cloud/2026-12-01/check-block-watch-20261201T130940Z-36d773.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T131010Z-ef0773)

File: `results/cloud/2026-12-01/check-block-watch-20261201T131010Z-ef0773.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T131041Z-4ecdef)

File: `results/cloud/2026-12-01/check-block-watch-20261201T131041Z-4ecdef.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T131111Z-7674f4)

File: `results/cloud/2026-12-01/check-block-watch-20261201T131111Z-7674f4.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T131141Z-6ed59d)

File: `results/cloud/2026-12-01/check-block-watch-20261201T131141Z-6ed59d.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T131212Z-9b8f2c)

File: `results/cloud/2026-12-01/check-block-watch-20261201T131212Z-9b8f2c.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T131242Z-df3657)

File: `results/cloud/2026-12-01/check-block-watch-20261201T131242Z-df3657.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T131312Z-6baf01)

File: `results/cloud/2026-12-01/check-block-watch-20261201T131312Z-6baf01.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T131343Z-a61f79)

File: `results/cloud/2026-12-01/check-block-watch-20261201T131343Z-a61f79.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T131413Z-27d50c)

File: `results/cloud/2026-12-01/check-block-watch-20261201T131413Z-27d50c.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T131443Z-72df1d)

File: `results/cloud/2026-12-01/check-block-watch-20261201T131443Z-72df1d.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T131513Z-f31bd2)

File: `results/cloud/2026-12-01/check-block-watch-20261201T131513Z-f31bd2.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T131544Z-3dde0b)

File: `results/cloud/2026-12-01/check-block-watch-20261201T131544Z-3dde0b.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T131614Z-acb733)

File: `results/cloud/2026-12-01/check-block-watch-20261201T131614Z-acb733.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T131645Z-71578e)

File: `results/cloud/2026-12-01/check-block-watch-20261201T131645Z-71578e.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T131715Z-113060)

File: `results/cloud/2026-12-01/check-block-watch-20261201T131715Z-113060.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T131745Z-fa885c)

File: `results/cloud/2026-12-01/check-block-watch-20261201T131745Z-fa885c.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T131816Z-eccdf9)

File: `results/cloud/2026-12-01/check-block-watch-20261201T131816Z-eccdf9.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T131846Z-126ede)

File: `results/cloud/2026-12-01/check-block-watch-20261201T131846Z-126ede.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T131917Z-54013a)

File: `results/cloud/2026-12-01/check-block-watch-20261201T131917Z-54013a.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T131947Z-2c8882)

File: `results/cloud/2026-12-01/check-block-watch-20261201T131947Z-2c8882.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T132018Z-e6c724)

File: `results/cloud/2026-12-01/check-block-watch-20261201T132018Z-e6c724.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T132049Z-68d9bc)

File: `results/cloud/2026-12-01/check-block-watch-20261201T132049Z-68d9bc.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T132119Z-e9ffa6)

File: `results/cloud/2026-12-01/check-block-watch-20261201T132119Z-e9ffa6.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T132150Z-efe02e)

File: `results/cloud/2026-12-01/check-block-watch-20261201T132150Z-efe02e.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T132220Z-3ab250)

File: `results/cloud/2026-12-01/check-block-watch-20261201T132220Z-3ab250.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T132251Z-138c7a)

File: `results/cloud/2026-12-01/check-block-watch-20261201T132251Z-138c7a.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T132321Z-429b9b)

File: `results/cloud/2026-12-01/check-block-watch-20261201T132321Z-429b9b.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T132351Z-59e234)

File: `results/cloud/2026-12-01/check-block-watch-20261201T132351Z-59e234.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T132422Z-1c0fc8)

File: `results/cloud/2026-12-01/check-block-watch-20261201T132422Z-1c0fc8.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T132452Z-183d10)

File: `results/cloud/2026-12-01/check-block-watch-20261201T132452Z-183d10.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T132522Z-16601f)

File: `results/cloud/2026-12-01/check-block-watch-20261201T132522Z-16601f.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T132553Z-2fe98c)

File: `results/cloud/2026-12-01/check-block-watch-20261201T132553Z-2fe98c.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T132623Z-dd3f4b)

File: `results/cloud/2026-12-01/check-block-watch-20261201T132623Z-dd3f4b.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T132654Z-b47180)

File: `results/cloud/2026-12-01/check-block-watch-20261201T132654Z-b47180.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T132724Z-5b9b4b)

File: `results/cloud/2026-12-01/check-block-watch-20261201T132724Z-5b9b4b.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T132754Z-17d7a9)

File: `results/cloud/2026-12-01/check-block-watch-20261201T132754Z-17d7a9.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T132825Z-358f1b)

File: `results/cloud/2026-12-01/check-block-watch-20261201T132825Z-358f1b.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T132855Z-cfd3d4)

File: `results/cloud/2026-12-01/check-block-watch-20261201T132855Z-cfd3d4.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T132926Z-e9d697)

File: `results/cloud/2026-12-01/check-block-watch-20261201T132926Z-e9d697.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T132956Z-034e28)

File: `results/cloud/2026-12-01/check-block-watch-20261201T132956Z-034e28.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T133026Z-cd1acd)

File: `results/cloud/2026-12-01/check-block-watch-20261201T133026Z-cd1acd.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T133057Z-2e65df)

File: `results/cloud/2026-12-01/check-block-watch-20261201T133057Z-2e65df.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T133128Z-5f07d3)

File: `results/cloud/2026-12-01/check-block-watch-20261201T133128Z-5f07d3.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T133158Z-75ca3f)

File: `results/cloud/2026-12-01/check-block-watch-20261201T133158Z-75ca3f.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-before-second-burn (20261201T133211Z-b3909f)

File: `results/cloud/2026-12-01/check-before-second-burn-20261201T133211Z-b3909f.jsonl`

```json
{
  "results": {
    "/lab/d1/write?rows=1": {
      "outcome": "http200",
      "error": null
    },
    "/lab/d1/virtual?rows=1": {
      "outcome": "app_error",
      "error": "D1_ERROR: Your account has exceeded D1's free tier daily row read limit. Upgrade to a paid plan or wait until tomorrow (midnight UTC) to continue. See https://developers.cloudflare.com/d1/platform/limits/ for more details."
    },
    "/lab/kv/write?n=1&prefix=sb": {
      "outcome": "app_error",
      "error": "KV put() limit exceeded for the day."
    },
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## requests-daily (20261201T133212Z-3b9f56)

File: `results/cloud/2026-12-01/requests-daily-20261201T133212Z-3b9f56.jsonl`

```json
{
  "documented_limit": 100000,
  "sent": 100000,
  "totals": {
    "http200": 100000
  },
  "firstLimited": null,
  "seconds": 400,
  "note": "ok_before counts only this run. Earlier requests that UTC day (probes, cron runs) come from scripts/analytics.mjs."
}
```

## check-block-watch (20261201T133228Z-e8573b)

File: `results/cloud/2026-12-01/check-block-watch-20261201T133228Z-e8573b.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T133259Z-925933)

File: `results/cloud/2026-12-01/check-block-watch-20261201T133259Z-925933.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T133329Z-37a086)

File: `results/cloud/2026-12-01/check-block-watch-20261201T133329Z-37a086.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T133400Z-ece4df)

File: `results/cloud/2026-12-01/check-block-watch-20261201T133400Z-ece4df.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T133430Z-ce6092)

File: `results/cloud/2026-12-01/check-block-watch-20261201T133430Z-ce6092.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T133500Z-98bdbf)

File: `results/cloud/2026-12-01/check-block-watch-20261201T133500Z-98bdbf.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T133531Z-feca34)

File: `results/cloud/2026-12-01/check-block-watch-20261201T133531Z-feca34.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T133601Z-b7414d)

File: `results/cloud/2026-12-01/check-block-watch-20261201T133601Z-b7414d.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T133632Z-fc86b0)

File: `results/cloud/2026-12-01/check-block-watch-20261201T133632Z-fc86b0.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T133702Z-250200)

File: `results/cloud/2026-12-01/check-block-watch-20261201T133702Z-250200.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T133733Z-b3a028)

File: `results/cloud/2026-12-01/check-block-watch-20261201T133733Z-b3a028.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T133803Z-7dda4f)

File: `results/cloud/2026-12-01/check-block-watch-20261201T133803Z-7dda4f.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T133833Z-db5dab)

File: `results/cloud/2026-12-01/check-block-watch-20261201T133833Z-db5dab.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T133904Z-91054c)

File: `results/cloud/2026-12-01/check-block-watch-20261201T133904Z-91054c.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T133934Z-60a373)

File: `results/cloud/2026-12-01/check-block-watch-20261201T133934Z-60a373.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T134005Z-530bbe)

File: `results/cloud/2026-12-01/check-block-watch-20261201T134005Z-530bbe.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T134035Z-0b3747)

File: `results/cloud/2026-12-01/check-block-watch-20261201T134035Z-0b3747.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T134106Z-837652)

File: `results/cloud/2026-12-01/check-block-watch-20261201T134106Z-837652.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T134136Z-d80e9c)

File: `results/cloud/2026-12-01/check-block-watch-20261201T134136Z-d80e9c.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T134206Z-7e1854)

File: `results/cloud/2026-12-01/check-block-watch-20261201T134206Z-7e1854.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T134237Z-37737c)

File: `results/cloud/2026-12-01/check-block-watch-20261201T134237Z-37737c.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T134307Z-28308f)

File: `results/cloud/2026-12-01/check-block-watch-20261201T134307Z-28308f.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T134337Z-4fb443)

File: `results/cloud/2026-12-01/check-block-watch-20261201T134337Z-4fb443.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T134407Z-85e9b4)

File: `results/cloud/2026-12-01/check-block-watch-20261201T134407Z-85e9b4.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T134438Z-f9bb4e)

File: `results/cloud/2026-12-01/check-block-watch-20261201T134438Z-f9bb4e.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T134508Z-4db5d8)

File: `results/cloud/2026-12-01/check-block-watch-20261201T134508Z-4db5d8.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T134539Z-6d881b)

File: `results/cloud/2026-12-01/check-block-watch-20261201T134539Z-6d881b.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T134609Z-8284d6)

File: `results/cloud/2026-12-01/check-block-watch-20261201T134609Z-8284d6.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T134639Z-468987)

File: `results/cloud/2026-12-01/check-block-watch-20261201T134639Z-468987.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T134710Z-b701db)

File: `results/cloud/2026-12-01/check-block-watch-20261201T134710Z-b701db.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T134740Z-2656d4)

File: `results/cloud/2026-12-01/check-block-watch-20261201T134740Z-2656d4.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T134810Z-ec5a3c)

File: `results/cloud/2026-12-01/check-block-watch-20261201T134810Z-ec5a3c.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T134841Z-02a586)

File: `results/cloud/2026-12-01/check-block-watch-20261201T134841Z-02a586.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T134912Z-a91a71)

File: `results/cloud/2026-12-01/check-block-watch-20261201T134912Z-a91a71.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T134942Z-666ccb)

File: `results/cloud/2026-12-01/check-block-watch-20261201T134942Z-666ccb.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T135012Z-b1397b)

File: `results/cloud/2026-12-01/check-block-watch-20261201T135012Z-b1397b.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T135043Z-597a8e)

File: `results/cloud/2026-12-01/check-block-watch-20261201T135043Z-597a8e.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T135113Z-6e5cda)

File: `results/cloud/2026-12-01/check-block-watch-20261201T135113Z-6e5cda.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T135144Z-609938)

File: `results/cloud/2026-12-01/check-block-watch-20261201T135144Z-609938.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T135214Z-292e0b)

File: `results/cloud/2026-12-01/check-block-watch-20261201T135214Z-292e0b.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T135245Z-4eb556)

File: `results/cloud/2026-12-01/check-block-watch-20261201T135245Z-4eb556.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T135315Z-f95640)

File: `results/cloud/2026-12-01/check-block-watch-20261201T135315Z-f95640.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T135346Z-10d4b5)

File: `results/cloud/2026-12-01/check-block-watch-20261201T135346Z-10d4b5.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T135416Z-77d0a2)

File: `results/cloud/2026-12-01/check-block-watch-20261201T135416Z-77d0a2.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T135446Z-ebfdba)

File: `results/cloud/2026-12-01/check-block-watch-20261201T135446Z-ebfdba.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T135517Z-4bdbb3)

File: `results/cloud/2026-12-01/check-block-watch-20261201T135517Z-4bdbb3.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T135547Z-c29e5f)

File: `results/cloud/2026-12-01/check-block-watch-20261201T135547Z-c29e5f.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T135617Z-0df7dd)

File: `results/cloud/2026-12-01/check-block-watch-20261201T135617Z-0df7dd.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T135648Z-1c1522)

File: `results/cloud/2026-12-01/check-block-watch-20261201T135648Z-1c1522.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T135718Z-74f182)

File: `results/cloud/2026-12-01/check-block-watch-20261201T135718Z-74f182.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T135748Z-771da7)

File: `results/cloud/2026-12-01/check-block-watch-20261201T135748Z-771da7.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T135819Z-4b922a)

File: `results/cloud/2026-12-01/check-block-watch-20261201T135819Z-4b922a.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T135849Z-00a494)

File: `results/cloud/2026-12-01/check-block-watch-20261201T135849Z-00a494.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T135919Z-7d01f6)

File: `results/cloud/2026-12-01/check-block-watch-20261201T135919Z-7d01f6.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T135950Z-9d6f35)

File: `results/cloud/2026-12-01/check-block-watch-20261201T135950Z-9d6f35.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T140020Z-5e4736)

File: `results/cloud/2026-12-01/check-block-watch-20261201T140020Z-5e4736.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T140051Z-6e0336)

File: `results/cloud/2026-12-01/check-block-watch-20261201T140051Z-6e0336.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T140121Z-a95731)

File: `results/cloud/2026-12-01/check-block-watch-20261201T140121Z-a95731.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T140151Z-53b3b8)

File: `results/cloud/2026-12-01/check-block-watch-20261201T140151Z-53b3b8.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T140222Z-2f1bb0)

File: `results/cloud/2026-12-01/check-block-watch-20261201T140222Z-2f1bb0.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T140252Z-be6859)

File: `results/cloud/2026-12-01/check-block-watch-20261201T140252Z-be6859.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T140323Z-fd3bf0)

File: `results/cloud/2026-12-01/check-block-watch-20261201T140323Z-fd3bf0.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T140353Z-2cf2ef)

File: `results/cloud/2026-12-01/check-block-watch-20261201T140353Z-2cf2ef.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T140424Z-23efa5)

File: `results/cloud/2026-12-01/check-block-watch-20261201T140424Z-23efa5.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T140454Z-91ad51)

File: `results/cloud/2026-12-01/check-block-watch-20261201T140454Z-91ad51.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T140524Z-4265dc)

File: `results/cloud/2026-12-01/check-block-watch-20261201T140524Z-4265dc.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T140555Z-fe7012)

File: `results/cloud/2026-12-01/check-block-watch-20261201T140555Z-fe7012.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T140625Z-151fcb)

File: `results/cloud/2026-12-01/check-block-watch-20261201T140625Z-151fcb.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T140655Z-9dbf2d)

File: `results/cloud/2026-12-01/check-block-watch-20261201T140655Z-9dbf2d.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T140726Z-61b80d)

File: `results/cloud/2026-12-01/check-block-watch-20261201T140726Z-61b80d.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T140756Z-ea7023)

File: `results/cloud/2026-12-01/check-block-watch-20261201T140756Z-ea7023.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T140826Z-e207c0)

File: `results/cloud/2026-12-01/check-block-watch-20261201T140826Z-e207c0.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T140856Z-d1e817)

File: `results/cloud/2026-12-01/check-block-watch-20261201T140856Z-d1e817.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T140927Z-069202)

File: `results/cloud/2026-12-01/check-block-watch-20261201T140927Z-069202.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T140957Z-146da6)

File: `results/cloud/2026-12-01/check-block-watch-20261201T140957Z-146da6.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T141027Z-879eed)

File: `results/cloud/2026-12-01/check-block-watch-20261201T141027Z-879eed.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T141057Z-c99f3b)

File: `results/cloud/2026-12-01/check-block-watch-20261201T141057Z-c99f3b.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T141128Z-fe3a65)

File: `results/cloud/2026-12-01/check-block-watch-20261201T141128Z-fe3a65.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T141158Z-fceb87)

File: `results/cloud/2026-12-01/check-block-watch-20261201T141158Z-fceb87.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T141228Z-30cf24)

File: `results/cloud/2026-12-01/check-block-watch-20261201T141228Z-30cf24.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T141259Z-21d11b)

File: `results/cloud/2026-12-01/check-block-watch-20261201T141259Z-21d11b.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T141329Z-57b0ed)

File: `results/cloud/2026-12-01/check-block-watch-20261201T141329Z-57b0ed.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T141359Z-a4330e)

File: `results/cloud/2026-12-01/check-block-watch-20261201T141359Z-a4330e.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T141430Z-8cc7f0)

File: `results/cloud/2026-12-01/check-block-watch-20261201T141430Z-8cc7f0.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T141500Z-fd7a48)

File: `results/cloud/2026-12-01/check-block-watch-20261201T141500Z-fd7a48.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T141530Z-097d14)

File: `results/cloud/2026-12-01/check-block-watch-20261201T141530Z-097d14.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T141601Z-b1e1f3)

File: `results/cloud/2026-12-01/check-block-watch-20261201T141601Z-b1e1f3.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T141631Z-6237bd)

File: `results/cloud/2026-12-01/check-block-watch-20261201T141631Z-6237bd.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T141702Z-5cbd24)

File: `results/cloud/2026-12-01/check-block-watch-20261201T141702Z-5cbd24.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T141732Z-9b9a2a)

File: `results/cloud/2026-12-01/check-block-watch-20261201T141732Z-9b9a2a.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T141803Z-6cddc8)

File: `results/cloud/2026-12-01/check-block-watch-20261201T141803Z-6cddc8.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T141833Z-e761a3)

File: `results/cloud/2026-12-01/check-block-watch-20261201T141833Z-e761a3.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T141903Z-024041)

File: `results/cloud/2026-12-01/check-block-watch-20261201T141903Z-024041.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T141934Z-0393f8)

File: `results/cloud/2026-12-01/check-block-watch-20261201T141934Z-0393f8.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T142004Z-31254f)

File: `results/cloud/2026-12-01/check-block-watch-20261201T142004Z-31254f.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T142035Z-d0453e)

File: `results/cloud/2026-12-01/check-block-watch-20261201T142035Z-d0453e.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T142105Z-e35026)

File: `results/cloud/2026-12-01/check-block-watch-20261201T142105Z-e35026.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T142135Z-652494)

File: `results/cloud/2026-12-01/check-block-watch-20261201T142135Z-652494.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T142206Z-75d4ad)

File: `results/cloud/2026-12-01/check-block-watch-20261201T142206Z-75d4ad.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T142236Z-48fff8)

File: `results/cloud/2026-12-01/check-block-watch-20261201T142236Z-48fff8.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T142306Z-814540)

File: `results/cloud/2026-12-01/check-block-watch-20261201T142306Z-814540.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T142337Z-d335a3)

File: `results/cloud/2026-12-01/check-block-watch-20261201T142337Z-d335a3.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T142407Z-bbb45e)

File: `results/cloud/2026-12-01/check-block-watch-20261201T142407Z-bbb45e.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T142437Z-7198d1)

File: `results/cloud/2026-12-01/check-block-watch-20261201T142437Z-7198d1.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T142508Z-7cc6c6)

File: `results/cloud/2026-12-01/check-block-watch-20261201T142508Z-7cc6c6.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T142538Z-01864a)

File: `results/cloud/2026-12-01/check-block-watch-20261201T142538Z-01864a.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T142608Z-2b7c35)

File: `results/cloud/2026-12-01/check-block-watch-20261201T142608Z-2b7c35.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T142639Z-0a6e88)

File: `results/cloud/2026-12-01/check-block-watch-20261201T142639Z-0a6e88.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T142709Z-4ec1ea)

File: `results/cloud/2026-12-01/check-block-watch-20261201T142709Z-4ec1ea.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T142740Z-26da28)

File: `results/cloud/2026-12-01/check-block-watch-20261201T142740Z-26da28.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T142810Z-ecf025)

File: `results/cloud/2026-12-01/check-block-watch-20261201T142810Z-ecf025.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T142841Z-808ab0)

File: `results/cloud/2026-12-01/check-block-watch-20261201T142841Z-808ab0.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T142911Z-bab5ef)

File: `results/cloud/2026-12-01/check-block-watch-20261201T142911Z-bab5ef.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T142941Z-19425a)

File: `results/cloud/2026-12-01/check-block-watch-20261201T142941Z-19425a.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T143012Z-7a8c04)

File: `results/cloud/2026-12-01/check-block-watch-20261201T143012Z-7a8c04.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T143042Z-97941c)

File: `results/cloud/2026-12-01/check-block-watch-20261201T143042Z-97941c.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T143113Z-306143)

File: `results/cloud/2026-12-01/check-block-watch-20261201T143113Z-306143.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T143143Z-590ca9)

File: `results/cloud/2026-12-01/check-block-watch-20261201T143143Z-590ca9.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T143214Z-e88a13)

File: `results/cloud/2026-12-01/check-block-watch-20261201T143214Z-e88a13.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T143244Z-905930)

File: `results/cloud/2026-12-01/check-block-watch-20261201T143244Z-905930.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T143315Z-da2986)

File: `results/cloud/2026-12-01/check-block-watch-20261201T143315Z-da2986.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T143345Z-62b356)

File: `results/cloud/2026-12-01/check-block-watch-20261201T143345Z-62b356.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T143415Z-080eaa)

File: `results/cloud/2026-12-01/check-block-watch-20261201T143415Z-080eaa.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T143446Z-b675db)

File: `results/cloud/2026-12-01/check-block-watch-20261201T143446Z-b675db.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T143516Z-6da0df)

File: `results/cloud/2026-12-01/check-block-watch-20261201T143516Z-6da0df.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T143547Z-1161b2)

File: `results/cloud/2026-12-01/check-block-watch-20261201T143547Z-1161b2.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T143617Z-e5157c)

File: `results/cloud/2026-12-01/check-block-watch-20261201T143617Z-e5157c.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T143648Z-e07d93)

File: `results/cloud/2026-12-01/check-block-watch-20261201T143648Z-e07d93.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T143718Z-372e6f)

File: `results/cloud/2026-12-01/check-block-watch-20261201T143718Z-372e6f.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T143749Z-edac49)

File: `results/cloud/2026-12-01/check-block-watch-20261201T143749Z-edac49.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T143819Z-6d5957)

File: `results/cloud/2026-12-01/check-block-watch-20261201T143819Z-6d5957.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T143849Z-1d3512)

File: `results/cloud/2026-12-01/check-block-watch-20261201T143849Z-1d3512.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T143920Z-f18fd6)

File: `results/cloud/2026-12-01/check-block-watch-20261201T143920Z-f18fd6.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T143950Z-0f32fa)

File: `results/cloud/2026-12-01/check-block-watch-20261201T143950Z-0f32fa.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T144020Z-01d55c)

File: `results/cloud/2026-12-01/check-block-watch-20261201T144020Z-01d55c.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T144051Z-70780f)

File: `results/cloud/2026-12-01/check-block-watch-20261201T144051Z-70780f.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T144121Z-3b3ac6)

File: `results/cloud/2026-12-01/check-block-watch-20261201T144121Z-3b3ac6.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T144152Z-0497e6)

File: `results/cloud/2026-12-01/check-block-watch-20261201T144152Z-0497e6.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T144222Z-92a453)

File: `results/cloud/2026-12-01/check-block-watch-20261201T144222Z-92a453.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T144252Z-5ef388)

File: `results/cloud/2026-12-01/check-block-watch-20261201T144252Z-5ef388.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T144322Z-af4fe9)

File: `results/cloud/2026-12-01/check-block-watch-20261201T144322Z-af4fe9.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T144353Z-387ee2)

File: `results/cloud/2026-12-01/check-block-watch-20261201T144353Z-387ee2.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T144423Z-a94198)

File: `results/cloud/2026-12-01/check-block-watch-20261201T144423Z-a94198.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T144453Z-25c0b7)

File: `results/cloud/2026-12-01/check-block-watch-20261201T144453Z-25c0b7.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T144524Z-5c89bb)

File: `results/cloud/2026-12-01/check-block-watch-20261201T144524Z-5c89bb.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T144554Z-3a99c2)

File: `results/cloud/2026-12-01/check-block-watch-20261201T144554Z-3a99c2.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T144624Z-a9f444)

File: `results/cloud/2026-12-01/check-block-watch-20261201T144624Z-a9f444.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T144655Z-cebf44)

File: `results/cloud/2026-12-01/check-block-watch-20261201T144655Z-cebf44.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T144725Z-1d3d16)

File: `results/cloud/2026-12-01/check-block-watch-20261201T144725Z-1d3d16.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T144755Z-a35f22)

File: `results/cloud/2026-12-01/check-block-watch-20261201T144755Z-a35f22.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T144826Z-c43a02)

File: `results/cloud/2026-12-01/check-block-watch-20261201T144826Z-c43a02.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T144856Z-0ac8c4)

File: `results/cloud/2026-12-01/check-block-watch-20261201T144856Z-0ac8c4.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T144927Z-acce32)

File: `results/cloud/2026-12-01/check-block-watch-20261201T144927Z-acce32.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T144957Z-bab502)

File: `results/cloud/2026-12-01/check-block-watch-20261201T144957Z-bab502.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T145027Z-29f13c)

File: `results/cloud/2026-12-01/check-block-watch-20261201T145027Z-29f13c.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T145058Z-0d85c4)

File: `results/cloud/2026-12-01/check-block-watch-20261201T145058Z-0d85c4.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T145128Z-65b022)

File: `results/cloud/2026-12-01/check-block-watch-20261201T145128Z-65b022.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T145159Z-597180)

File: `results/cloud/2026-12-01/check-block-watch-20261201T145159Z-597180.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T145229Z-776c43)

File: `results/cloud/2026-12-01/check-block-watch-20261201T145229Z-776c43.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T145259Z-e0b966)

File: `results/cloud/2026-12-01/check-block-watch-20261201T145259Z-e0b966.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T145330Z-d87a13)

File: `results/cloud/2026-12-01/check-block-watch-20261201T145330Z-d87a13.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T145400Z-119bb1)

File: `results/cloud/2026-12-01/check-block-watch-20261201T145400Z-119bb1.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T145431Z-80a584)

File: `results/cloud/2026-12-01/check-block-watch-20261201T145431Z-80a584.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T145501Z-08078b)

File: `results/cloud/2026-12-01/check-block-watch-20261201T145501Z-08078b.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T145532Z-a9c104)

File: `results/cloud/2026-12-01/check-block-watch-20261201T145532Z-a9c104.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T145602Z-f65cdd)

File: `results/cloud/2026-12-01/check-block-watch-20261201T145602Z-f65cdd.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T145633Z-ef5183)

File: `results/cloud/2026-12-01/check-block-watch-20261201T145633Z-ef5183.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T145703Z-bf7b2a)

File: `results/cloud/2026-12-01/check-block-watch-20261201T145703Z-bf7b2a.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T145733Z-18ad6d)

File: `results/cloud/2026-12-01/check-block-watch-20261201T145733Z-18ad6d.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T145803Z-338abc)

File: `results/cloud/2026-12-01/check-block-watch-20261201T145803Z-338abc.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T145834Z-f1510c)

File: `results/cloud/2026-12-01/check-block-watch-20261201T145834Z-f1510c.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T145904Z-9cc735)

File: `results/cloud/2026-12-01/check-block-watch-20261201T145904Z-9cc735.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T145934Z-ca6ee2)

File: `results/cloud/2026-12-01/check-block-watch-20261201T145934Z-ca6ee2.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T150005Z-b3a2b1)

File: `results/cloud/2026-12-01/check-block-watch-20261201T150005Z-b3a2b1.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T150035Z-82cffc)

File: `results/cloud/2026-12-01/check-block-watch-20261201T150035Z-82cffc.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T150106Z-3ee669)

File: `results/cloud/2026-12-01/check-block-watch-20261201T150106Z-3ee669.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T150136Z-df3a6a)

File: `results/cloud/2026-12-01/check-block-watch-20261201T150136Z-df3a6a.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T150207Z-9ec84c)

File: `results/cloud/2026-12-01/check-block-watch-20261201T150207Z-9ec84c.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T150237Z-7d2d5b)

File: `results/cloud/2026-12-01/check-block-watch-20261201T150237Z-7d2d5b.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T150308Z-db2c6e)

File: `results/cloud/2026-12-01/check-block-watch-20261201T150308Z-db2c6e.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-block-watch (20261201T150338Z-28653f)

File: `results/cloud/2026-12-01/check-block-watch-20261201T150338Z-28653f.jsonl`

```json
{
  "results": {
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

## check-morning (20261202T011529Z-30996b)

File: `results/cloud/2026-12-02/check-morning-20261202T011529Z-30996b.jsonl`

```json
{
  "results": {
    "/lab/kv/write?n=1&prefix=morning": {
      "outcome": "http200",
      "error": null
    },
    "/lab/kv/read?n=1&prefix=w0": {
      "outcome": "http200",
      "error": null
    },
    "/lab/kv/list?n=1&prefix=w0": {
      "outcome": "http200",
      "error": null
    },
    "/lab/d1/virtual?rows=1": {
      "outcome": "http200",
      "error": null
    },
    "/lab/d1/write?rows=1": {
      "outcome": "http200",
      "error": null
    },
    "/api/bookmarks": {
      "outcome": "http200",
      "error": null
    },
    "/healthz": {
      "outcome": "http200",
      "error": null
    }
  }
}
```

