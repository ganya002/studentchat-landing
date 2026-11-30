import "server-only";

import { createHash } from "node:crypto";

/**
 * A small in-memory limiter: at most LIMIT signups per client per WINDOW_MS,
 * per server instance. It only holds a salted hash of the client address in
 * memory and never writes it anywhere. Good enough to stop a script hammering
 * one instance; not a global guarantee.
 */
const LIMIT = 5;
const WINDOW_MS = 10 * 60 * 1000;
const SALT = crypto.randomUUID();
const hits = new Map<string, number[]>();

export function clientKey(request: Request) {
  const ip = request.headers.get("x-real-ip") ?? request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  return createHash("sha256").update(SALT + ip).digest("hex");
}

export function allow(key: string, now = Date.now()) {
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= LIMIT) {
    hits.set(key, recent);
    return false;
  }
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 10_000) hits.clear();
  return true;
}
