import { waitlistConfig } from "@/lib/waitlist/config";
import { verifyUnsubscribe } from "@/lib/waitlist/crypto";
import { rateLimited } from "@/lib/waitlist/rate-limit";
import { clientIp, json } from "@/lib/waitlist/request";
import { unsubscribe } from "@/lib/waitlist/resend";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * POST only, so link scanners that open every URL in an email can't unsubscribe anyone.
 * Handles both the button on /waitlist/unsubscribe and one-click unsubscribe from mail apps
 * (RFC 8058), which post "List-Unsubscribe=One-Click" with the signed link's own query string.
 */
export async function POST(req: Request) {
  const url = new URL(req.url);
  const fromPage = (req.headers.get("accept") ?? "").includes("text/html");
  const back = (q: string) => Response.redirect(new URL(`/waitlist/unsubscribe?${q}`, url), 303);

  const cfg = waitlistConfig();
  if (!cfg) return fromPage ? back("status=error") : json({ ok: false }, 503);
  if (rateLimited(`unsub:${clientIp(req)}`, 20, 10 * 60_000)) return fromPage ? back("status=error") : json({ ok: false }, 429);

  const email = verifyUnsubscribe(cfg.signingSecret, url.searchParams.get("e"), url.searchParams.get("t"));
  if (!email) return fromPage ? back("status=invalid") : json({ ok: false, error: "invalid" }, 400);

  const ok = await unsubscribe(cfg, email);
  if (fromPage) return back(ok ? "status=done" : "status=error");
  return json({ ok }, ok ? 200 : 502);
}

export function GET() {
  return json({ ok: false, error: "method" }, 405);
}
