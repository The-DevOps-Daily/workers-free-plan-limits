#!/usr/bin/env node
// The external endpoint the Worker fetches during the subrequest and unfurl
// probes. Run it on a short-lived VM (port 80 there), or locally on 8812.
//   /ok            200, tiny body
//   /redirect/N    a chain of N 302s that ends at /ok
//   /page?kb=N     an HTML article of about N KB, the same bytes every time
import { createServer } from "node:http";

const port = Number(process.env.PORT ?? 8812);
let hits = 0;

function mulberry32(seed) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const WORDS = "the a worker edge request limit plan free cron database read write cache key value queue log metric deploy route zone token isolate".split(" ");
const pages = new Map();
function page(kb) {
  if (pages.has(kb)) return pages.get(kb);
  const rnd = mulberry32(kb);
  const parts = [`<!doctype html><html><head><meta charset="utf-8"><title>Probe page ${kb} KB</title><meta property="og:title" content="Probe page, ${kb} KB"></head><body><article>`];
  let size = parts[0].length;
  while (size < kb * 1024) {
    const n = 20 + Math.floor(rnd() * 60);
    const words = Array.from({ length: n }, () => WORDS[Math.floor(rnd() * WORDS.length)]).join(" ");
    const p = `<p class="c${Math.floor(rnd() * 9)}">${words} <a href="/x/${Math.floor(rnd() * 1e6)}">link</a></p>\n`;
    parts.push(p);
    size += p.length;
  }
  parts.push("</article></body></html>");
  const body = Buffer.from(parts.join(""));
  pages.set(kb, body);
  return body;
}

createServer((req, res) => {
  const url = new URL(req.url, "http://x");
  // /hits itself is not counted, so before/after differences are exact.
  if (url.pathname !== "/hits") hits++;
  const redirect = url.pathname.match(/^\/redirect\/(\d+)$/);
  if (url.pathname === "/ok") {
    res.writeHead(200, { "content-type": "text/plain" }).end("ok\n");
  } else if (redirect) {
    const n = Number(redirect[1]);
    res.writeHead(302, { location: n > 1 ? `/redirect/${n - 1}${url.search}` : `/ok${url.search}` }).end();
  } else if (url.pathname === "/page") {
    const kb = Math.min(Math.max(Number(url.searchParams.get("kb")) || 50, 1), 20000);
    const body = page(kb);
    res.writeHead(200, { "content-type": "text/html; charset=utf-8", "content-length": body.length }).end(body);
  } else if (url.pathname === "/hits") {
    res.writeHead(200, { "content-type": "application/json" }).end(JSON.stringify({ hits }));
  } else {
    res.writeHead(404).end();
  }
}).listen(port, () => console.log(`target listening on :${port}`));
