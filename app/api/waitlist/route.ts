import { CONSENT_VERSION, waitlistConfig } from "@/lib/waitlist/config";
import { hmac, newToken, removeTokenFor, sha256 } from "@/lib/waitlist/crypto";
import { clientIp, isSameOrigin, json } from "@/lib/waitlist/request";
import { waitlistSchema } from "@/lib/waitlist/schema";
import { callRpc, sendConfirmEmail, verifyTurnstile } from "@/lib/waitlist/services";
import { SITE_URL } from "@/lib/site";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** The one reply for "accepted", whether or not the address was already on the list. */
const ACCEPTED = { ok: true };

export async function POST(req: Request) {
  const cfg = waitlistConfig();
  if (!cfg) return json({ ok: false, error: "closed" }, 503);
  if (!isSameOrigin(req)) return json({ ok: false, error: "forbidden" }, 403);
  if (!(req.headers.get("content-type") ?? "").startsWith("application/json")) return json({ ok: false, error: "bad_request" }, 415);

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
    // A filled honeypot gets the normal reply, so bots learn nothing.
    if ((body as { company?: unknown })?.company) return json(ACCEPTED);
    return json({ ok: false, error: "invalid", message: parsed.error.issues[0]?.message ?? "Check the form and try again." }, 400);
  }
  const { email, firstName, turnstileToken } = parsed.data;

  const ip = clientIp(req);
  if (!(await verifyTurnstile(cfg.turnstileSecret, turnstileToken, ip))) {
    return json({ ok: false, error: "challenge", message: "The security check didn’t pass. Please try it again." }, 400);
  }

  const confirmToken = newToken();
  const removeToken = removeTokenFor(cfg.hashSecret, email);

  try {
    const result = await callRpc<string>(cfg, "waitlist_join", {
      p_email: email,
      p_first_name: firstName,
      p_consent_version: CONSENT_VERSION,
      p_ip_hash: hmac(cfg.hashSecret, `ip:${ip ?? "unknown"}`),
      p_confirm_token_hash: sha256(confirmToken),
      p_remove_token_hash: sha256(removeToken)
    });
    if (result === "limited") return json({ ok: false, error: "limited", message: "Too many tries from this network. Please wait an hour and try again." }, 429);
    if (result === "send") {
      await sendConfirmEmail(
        cfg,
        email,
        firstName,
        `${SITE_URL}/ios-waitlist/confirm?token=${confirmToken}`,
        `${SITE_URL}/ios-waitlist/remove?token=${removeToken}`
      );
    }
    return json(ACCEPTED);
  } catch (err) {
    console.error("waitlist join failed", err instanceof Error ? err.message : "unknown");
    return json({ ok: false, error: "server", message: "Something went wrong on our side. Please try again in a few minutes." }, 500);
  }
}

export function GET() {
  return json({ ok: false, error: "method" }, 405);
}
