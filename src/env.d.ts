interface Env {
  DB: D1Database;
  DB_STORAGE: D1Database;
  CACHE: KVNamespace;
  CHECK_BATCH: string;
  METRICS: string;
  PROBE_TARGET: string;
  API_TOKEN?: string;
  LAB_TOKEN?: string;
}
