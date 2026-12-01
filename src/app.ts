// Shelf: a small read-later API. Save a URL, the Worker fetches the page for
// its title, lists are cached in KV for a minute, and a cron job re-checks
// old bookmarks for dead links.
import { Tally, bearer, json } from "./util";

const LIST_TTL = 60; // seconds; KV's minimum expirationTtl

export interface Unfurl {
  status: number | null;
  title: string | null;
  bytes: number;
}

// Fetches a page and pulls out its title. Each call is one subrequest, plus
// one more for every redirect it follows.
export async function unfurl(target: string, method: "GET" | "HEAD" = "GET"): Promise<Unfurl> {
  const res = await fetch(target, {
    method,
    redirect: "follow",
    headers: { "user-agent": "shelf-unfurl/1.0 (+https://github.com/The-DevOps-Daily/workers-free-plan-limits)" },
    signal: AbortSignal.timeout(8000),
  });
  if (method === "HEAD" || !(res.headers.get("content-type") ?? "").includes("html")) {
    await res.body?.cancel();
    return { status: res.status, title: null, bytes: 0 };
  }
  let title = "";
  let ogTitle: string | null = null;
  const rewritten = new HTMLRewriter()
    .on("title", { text: (t) => void (title += t.text) })
    .on('meta[property="og:title"]', { element: (el) => void (ogTitle = el.getAttribute("content")) })
    .transform(res);
  const body = await rewritten.arrayBuffer();
  const best = (ogTitle ?? title).trim().slice(0, 300);
  return { status: res.status, title: best || null, bytes: body.byteLength };
}

function validUrl(raw: unknown): string | null {
  if (typeof raw !== "string" || raw.length > 2000) return null;
  try {
    const u = new URL(raw);
    return u.protocol === "http:" || u.protocol === "https:" ? u.toString() : null;
  } catch {
    return null;
  }
}

function validTags(raw: unknown): string[] {
  if (!Array.isArray(raw)) return [];
  return [...new Set(raw.filter((t) => typeof t === "string" && /^[a-z0-9-]{1,32}$/.test(t)))].slice(0, 10);
}

async function create(request: Request, env: Env, tally: Tally): Promise<Response> {
  if (!bearer(request, env.API_TOKEN)) return json({ error: "unauthorized" }, { status: 401 });
  const body = (await request.json().catch(() => null)) as { url?: unknown; tags?: unknown } | null;
  const url = validUrl(body?.url);
  if (!url) return json({ error: "url must be an http(s) URL" }, { status: 400 });
  const tags = validTags(body?.tags);

  let info: Unfurl = { status: null, title: null, bytes: 0 };
  try {
    info = await unfurl(url);
  } catch {
    // Saved anyway; the cron job records the status later.
  }
  const now = Date.now();
  const ins = await env.DB.prepare(
    "INSERT INTO bookmarks (url, title, status, created_at, checked_at) VALUES (?, ?, ?, ?, ?) ON CONFLICT (url) DO NOTHING RETURNING id",
  )
    .bind(url, info.title, info.status, now, now)
    .all<{ id: number }>();
  tally.add(ins.meta);
  const id = ins.results[0]?.id;
  if (id === undefined) return json({ error: "already saved" }, { status: 409 });
  if (tags.length) {
    const stmt = env.DB.prepare("INSERT OR IGNORE INTO tags (tag, bookmark_id) VALUES (?, ?)");
    for (const r of await env.DB.batch(tags.map((t) => stmt.bind(t, id)))) tally.add(r.meta);
  }
  return json({ id, url, title: info.title, status: info.status, tags, page_bytes: info.bytes }, { status: 201 });
}

async function list(url: URL, env: Env, ctx: ExecutionContext, tally: Tally): Promise<Response> {
  const tag = url.searchParams.get("tag");
  if (tag !== null && !/^[a-z0-9-]{1,32}$/.test(tag)) return json({ error: "bad tag" }, { status: 400 });
  const key = `list:${tag ?? "*"}`;
  const cached = await env.CACHE.get(key, { type: "text", cacheTtl: LIST_TTL });
  if (cached !== null) return new Response(cached, { headers: { "content-type": "application/json; charset=utf-8", "x-cache": "hit" } });

  const q = tag
    ? env.DB.prepare(
        "SELECT b.id, b.url, b.title, b.status, b.created_at FROM tags t JOIN bookmarks b ON b.id = t.bookmark_id WHERE t.tag = ? ORDER BY b.id DESC LIMIT 50",
      ).bind(tag)
    : env.DB.prepare("SELECT id, url, title, status, created_at FROM bookmarks ORDER BY id DESC LIMIT 50");
  const res = await q.all();
  tally.add(res.meta);
  const body = JSON.stringify({ bookmarks: res.results });
  const put = env.CACHE.put(key, body, { expirationTtl: LIST_TTL });
  if (env.METRICS === "1") await put;
  else ctx.waitUntil(put);
  return new Response(body, { headers: { "content-type": "application/json; charset=utf-8", "x-cache": "miss" } });
}

async function search(url: URL, env: Env, tally: Tally): Promise<Response> {
  const q = (url.searchParams.get("q") ?? "").trim();
  if (q.length < 2 || q.length > 50) return json({ error: "q must be 2 to 50 characters" }, { status: 400 });
  // A substring search cannot use an index, so it reads every bookmark.
  const like = `%${q.replace(/[%_\\]/g, (c) => `\\${c}`)}%`;
  const res = await env.DB.prepare(
    "SELECT id, url, title FROM bookmarks WHERE title LIKE ?1 ESCAPE '\\' OR url LIKE ?1 ESCAPE '\\' ORDER BY id DESC LIMIT 20",
  )
    .bind(like)
    .all();
  tally.add(res.meta);
  return json({ q, results: res.results });
}

export async function handleApp(request: Request, env: Env, ctx: ExecutionContext, url: URL, tally: Tally): Promise<Response> {
  const { pathname } = url;
  const method = request.method;
  if (pathname === "/") return new Response("shelf: a read-later API. See /api/bookmarks\n");
  if (pathname === "/healthz") return new Response("ok\n");
  if (pathname === "/api/bookmarks" && method === "POST") return create(request, env, tally);
  if (pathname === "/api/bookmarks" && method === "GET") return list(url, env, ctx, tally);
  if (pathname === "/api/search" && method === "GET") return search(url, env, tally);
  const one = pathname.match(/^\/api\/bookmarks\/(\d{1,12})$/);
  if (one && method === "GET") {
    const res = await env.DB.prepare("SELECT id, url, title, status, created_at, checked_at FROM bookmarks WHERE id = ?").bind(Number(one[1])).all();
    tally.add(res.meta);
    return res.results.length ? json(res.results[0]) : json({ error: "not found" }, { status: 404 });
  }
  if (one && method === "DELETE") {
    if (!bearer(request, env.API_TOKEN)) return json({ error: "unauthorized" }, { status: 401 });
    const id = Number(one[1]);
    const rs = await env.DB.batch([
      env.DB.prepare("DELETE FROM tags WHERE bookmark_id = ?").bind(id),
      env.DB.prepare("DELETE FROM bookmarks WHERE id = ?").bind(id),
    ]);
    for (const r of rs) tally.add(r.meta);
    return json({ deleted: rs[1].meta.changes ?? 0 });
  }
  return json({ error: "not found" }, { status: 404 });
}
