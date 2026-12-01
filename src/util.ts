export function json(body: unknown, init: ResponseInit = {}): Response {
  const headers = new Headers(init.headers);
  headers.set("content-type", "application/json; charset=utf-8");
  return new Response(JSON.stringify(body), { ...init, headers });
}

// Constant-time bearer check. Tokens shorter than 32 characters are refused,
// so an unset or placeholder secret never opens a route.
export function bearer(request: Request, token: string | undefined): boolean {
  if (!token || token.length < 32) return false;
  const given = request.headers.get("authorization") ?? "";
  const want = `Bearer ${token}`;
  if (given.length !== want.length) return false;
  let diff = 0;
  for (let i = 0; i < want.length; i++) diff |= given.charCodeAt(i) ^ want.charCodeAt(i);
  return diff === 0;
}

// Adds up the rows_read / rows_written D1 reports in every result's meta.
export class Tally {
  rowsRead = 0;
  rowsWritten = 0;
  queries = 0;
  add(meta: { rows_read?: number; rows_written?: number } | undefined): void {
    this.queries++;
    this.rowsRead += meta?.rows_read ?? 0;
    this.rowsWritten += meta?.rows_written ?? 0;
  }
  headers(): Record<string, string> {
    return {
      "x-d1-queries": String(this.queries),
      "x-d1-rows-read": String(this.rowsRead),
      "x-d1-rows-written": String(this.rowsWritten),
    };
  }
}

export function intParam(url: URL, name: string, def: number, max: number): number {
  const raw = url.searchParams.get(name);
  const n = raw === null ? def : Number(raw);
  if (!Number.isInteger(n) || n < 0) throw new RangeError(`${name} must be a non-negative integer`);
  return Math.min(n, max);
}

export function errorInfo(e: unknown): { name: string; message: string } {
  if (e instanceof Error) return { name: e.name, message: e.message.slice(0, 500) };
  return { name: "unknown", message: String(e).slice(0, 500) };
}
