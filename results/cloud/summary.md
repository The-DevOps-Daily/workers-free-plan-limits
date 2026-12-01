# Results (cloud)

Code: 2f5b03fb3ee47f79, 90689404876c608c, 8d50b8012da406b9, 1fe9693acfdde33f. Runs: 86. Generated 2026-12-01T12:15:00.881Z.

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

File: `results/cloud/2026-12-01/requests-watch-20261201T115721Z-f0b097.jsonl` (INCOMPLETE: no run_end)

```json
null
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

