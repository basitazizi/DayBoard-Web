import "server-only";

/**
 * A small in-memory limiter. Each server instance keeps its own counts, so this is a speed bump
 * against scripted sign-ups, not a hard guarantee. Duplicate checks in Resend, the honeypot and
 * (when configured) Turnstile do the rest. No IP address is stored anywhere else.
 */
const hits = new Map<string, number[]>();

export function rateLimited(key: string, limit: number, windowMs: number, now = Date.now()): boolean {
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) {
    for (const [k, v] of hits) if (!v.some((t) => now - t < windowMs)) hits.delete(k);
  }
  return recent.length > limit;
}
