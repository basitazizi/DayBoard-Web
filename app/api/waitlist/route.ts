import { waitlistConfig } from "@/lib/waitlist/config";
import { rateLimited } from "@/lib/waitlist/rate-limit";
import { clientIp, isSameOrigin, json, verifyTurnstile } from "@/lib/waitlist/request";
import { joinWaitlist } from "@/lib/waitlist/resend";
import { waitlistSchema } from "@/lib/waitlist/schema";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * The one reply for "accepted", whether the address is new or already on the list, so the form
 * can't be used to find out who has signed up. Only the person who owns the inbox sees the email.
 */
const ACCEPTED = { ok: true };
const LIMITED = { ok: false, error: "limited", message: "Too many tries. Wait a few minutes and try again." };

export async function POST(req: Request) {
  const cfg = waitlistConfig();
  if (!cfg) return json({ ok: false, error: "closed", message: "The waitlist isn’t open yet." }, 503);
  if (!isSameOrigin(req)) return json({ ok: false, error: "forbidden" }, 403);
  if (!(req.headers.get("content-type") ?? "").startsWith("application/json")) return json({ ok: false, error: "bad_request" }, 415);

  const ip = clientIp(req);
  // 5 tries per 10 minutes per network, 20 a day.
  if (rateLimited(`ip:${ip}`, 5, 10 * 60_000) || rateLimited(`ipd:${ip}`, 20, 86_400_000)) return json(LIMITED, 429);

  const raw = await req.text();
  if (raw.length > 4096) return json({ ok: false, error: "bad_request" }, 413);

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return json({ ok: false, error: "bad_request" }, 400);
  }

  const parsed = waitlistSchema.safeParse(body);
  if (!parsed.success) {
    const issue = parsed.error.issues.find((i) => ["email", "beta", "name", "reason"].includes(String(i.path[0])));
    return json({ ok: false, error: "invalid", field: issue?.path[0] ?? null, message: issue?.message ?? "Check the form and try again." }, 400);
  }
  const { email, beta, name, reason, turnstileToken, company, elapsed } = parsed.data;

  // Bots: a filled hidden field, or a form sent faster than a person can type. They get the normal reply and nothing happens.
  if (company || (elapsed > 0 && elapsed < 1200)) return json(ACCEPTED);

  if (cfg.turnstileSecret && !(await verifyTurnstile(cfg.turnstileSecret, turnstileToken, ip))) {
    return json({ ok: false, error: "challenge", message: "The security check didn’t pass. Please try again." }, 400);
  }

  // The same address over and over, from anywhere.
  if (rateLimited(`email:${email}`, 3, 60 * 60_000)) return json(ACCEPTED);

  try {
    const result = await joinWaitlist(cfg, { email, beta, name, reason: reason.replace(/\s+/g, " ") });
    if (result === "failed") {
      return json({ ok: false, error: "server", message: "We couldn’t add you just now, and nothing was saved. Please try again in a few minutes." }, 502);
    }
    return json(ACCEPTED);
  } catch (err) {
    console.error("waitlist: join threw", err instanceof Error ? err.name : "unknown");
    return json({ ok: false, error: "server", message: "We couldn’t add you just now, and nothing was saved. Please try again in a few minutes." }, 500);
  }
}

export function GET() {
  return json({ ok: false, error: "method" }, 405);
}
