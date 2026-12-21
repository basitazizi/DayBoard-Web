import "server-only";

type Rpc = "waitlist_join" | "waitlist_confirm" | "waitlist_remove";

/** Calls a waitlist database function with the server's secret key. Never called from the browser. */
export async function callRpc<T>(cfg: { supabaseUrl: string; supabaseSecretKey: string }, fn: Rpc, args: Record<string, string>): Promise<T> {
  const res = await fetch(`${cfg.supabaseUrl.replace(/\/$/, "")}/rest/v1/rpc/${fn}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      apikey: cfg.supabaseSecretKey,
      Authorization: `Bearer ${cfg.supabaseSecretKey}`
    },
    body: JSON.stringify(args),
    cache: "no-store",
    signal: AbortSignal.timeout(8000)
  });
  if (!res.ok) throw new Error(`rpc ${fn} failed: ${res.status}`);
  return (await res.json()) as T;
}

/** Server-side Turnstile check. The token alone proves nothing until Cloudflare confirms it. */
export async function verifyTurnstile(secret: string, token: string, ip: string | null): Promise<boolean> {
  const body = new URLSearchParams({ secret, response: token });
  if (ip) body.set("remoteip", ip);
  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body,
      cache: "no-store",
      signal: AbortSignal.timeout(8000)
    });
    const data = (await res.json()) as { success?: boolean; action?: string };
    return data.success === true && (data.action === undefined || data.action === "waitlist");
  } catch {
    return false;
  }
}

export async function sendConfirmEmail(
  cfg: { resendKey: string; fromEmail: string },
  to: string,
  firstName: string,
  confirmUrl: string,
  removeUrl: string
) {
  const hello = firstName ? `Hi ${firstName},` : "Hi,";
  const text = [
    hello,
    "",
    "Confirm that you'd like to hear when the DayBoard iPhone beta opens, and when DayBoard arrives on the App Store:",
    confirmUrl,
    "",
    "The link expires in 24 hours. If you didn't ask for this, ignore this email and you won't hear from us again.",
    "",
    `Remove this address from the list: ${removeUrl}`,
    "",
    "DayBoard — A product of Arvylin."
  ].join("\n");
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${cfg.resendKey}` },
    body: JSON.stringify({
      from: cfg.fromEmail,
      to: [to],
      subject: "Confirm your place on the DayBoard iPhone waitlist",
      text,
      headers: { "List-Unsubscribe": `<${removeUrl}>` }
    }),
    cache: "no-store",
    signal: AbortSignal.timeout(8000)
  });
  if (!res.ok) throw new Error(`email failed: ${res.status}`);
}
