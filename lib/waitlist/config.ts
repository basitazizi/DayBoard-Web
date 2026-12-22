import "server-only";

/**
 * Server-only waitlist settings. Every secret is read here and nowhere else, and nothing here is
 * ever sent to the browser. The waitlist stays closed unless WAITLIST_ENABLED is exactly "true"
 * and every required value is present.
 */
export type WaitlistConfig = {
  resendKey: string;
  segmentId: string;
  /** Optional. People who want the TestFlight beta are also added here. */
  betaSegmentId: string | null;
  fromEmail: string;
  signingSecret: string;
  /** Optional. Both Turnstile keys must be set for the check to be used. */
  turnstileSecret: string | null;
};

export function waitlistConfig(): WaitlistConfig | null {
  if (process.env.WAITLIST_ENABLED !== "true") return null;
  const resendKey = process.env.RESEND_API_KEY ?? "";
  const segmentId = process.env.RESEND_WAITLIST_SEGMENT_ID ?? "";
  const fromEmail = process.env.WAITLIST_FROM_EMAIL ?? "";
  const signingSecret = process.env.WAITLIST_SIGNING_SECRET ?? "";
  if (!resendKey || !segmentId || !fromEmail || signingSecret.length < 32) return null;
  return { resendKey, segmentId, betaSegmentId: process.env.RESEND_BETA_SEGMENT_ID || null, fromEmail, signingSecret, turnstileSecret: turnstileKeys()?.secret ?? null };
}

function turnstileKeys() {
  const site = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "";
  const secret = process.env.TURNSTILE_SECRET_KEY ?? "";
  return site && secret ? { site, secret } : null;
}

/** Public Turnstile site key, only when the server also holds the secret. */
export const turnstileSiteKey = () => turnstileKeys()?.site ?? null;

export const isWaitlistOpen = () => waitlistConfig() !== null;
