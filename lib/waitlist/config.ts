import "server-only";

/**
 * Server-only waitlist settings. Every secret is read here and nowhere else, and nothing here is
 * ever sent to the browser. The waitlist stays closed unless WAITLIST_ENABLED is exactly "true"
 * and every required secret is present.
 */
export const CONSENT_VERSION = "2026-12-21";
export const CONSENT_TEXT = "Email me about the DayBoard iPhone beta and launch. Nothing else. I can unsubscribe from any email.";

type Config = {
  supabaseUrl: string;
  supabaseSecretKey: string;
  turnstileSecret: string;
  hashSecret: string;
  resendKey: string;
  fromEmail: string;
};

export function waitlistConfig(): Config | null {
  if (process.env.WAITLIST_ENABLED !== "true") return null;
  const c = {
    supabaseUrl: process.env.WAITLIST_SUPABASE_URL ?? "",
    supabaseSecretKey: process.env.WAITLIST_SUPABASE_SECRET_KEY ?? "",
    turnstileSecret: process.env.TURNSTILE_SECRET_KEY ?? "",
    hashSecret: process.env.WAITLIST_HASH_SECRET ?? "",
    resendKey: process.env.RESEND_API_KEY ?? "",
    fromEmail: process.env.WAITLIST_FROM_EMAIL ?? ""
  };
  if (Object.values(c).some((v) => !v) || c.hashSecret.length < 32) return null;
  return c;
}

export function isWaitlistOpen() {
  return waitlistConfig() !== null && Boolean(process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY);
}
