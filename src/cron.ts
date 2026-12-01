import { unfurl } from "./app";
import { burn } from "./lab";
import { Tally, errorInfo } from "./util";

// Re-checks the least recently checked bookmarks. Each check is one HEAD
// subrequest (plus one per redirect), so CHECK_BATCH must stay under the
// free plan's 50 subrequests per invocation, minus the D1 queries below.
export async function checkBookmarks(env: Env, override?: { batch?: number; units?: number }): Promise<Record<string, unknown>> {
  const tally = new Tally();
  const batch = override?.batch ?? Number(env.CHECK_BATCH);
  const due = await env.DB.prepare("SELECT id, url FROM bookmarks ORDER BY checked_at ASC LIMIT ?").bind(batch).all<{ id: number; url: string }>();
  tally.add(due.meta);
  const now = Date.now();
  const updates: D1PreparedStatement[] = [];
  let checked = 0;
  let firstError: ReturnType<typeof errorInfo> | null = null;
  for (const b of due.results) {
    let status: number | null = null;
    try {
      status = (await unfurl(b.url, "HEAD")).status;
      checked++;
    } catch (e) {
      firstError ??= errorInfo(e);
    }
    updates.push(env.DB.prepare("UPDATE bookmarks SET status = ?, checked_at = ? WHERE id = ?").bind(status, now, b.id));
  }
  // One batch counts as one query against the per-invocation limit.
  if (updates.length) for (const r of await env.DB.batch(updates)) tally.add(r.meta);
  const checksum = override?.units ? burn(override.units) : 0;
  return { due: due.results.length, checked, firstError, checksum, rowsRead: tally.rowsRead, rowsWritten: tally.rowsWritten };
}
