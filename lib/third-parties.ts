/**
 * Outside services DayBoard uses, with their own terms and privacy policies.
 * Anthropic's links were checked on 2026-12-21; the others are the providers' standard addresses and are on the
 * launch checklist to click through before going live.
 */
export type ThirdParty = { name: string; use: string; terms?: string; privacy: string };

export const THIRD_PARTIES: readonly ThirdParty[] = [
  { name: "Supabase", use: "Stores accounts and data for signed-in users", terms: "https://supabase.com/terms", privacy: "https://supabase.com/privacy" },
  {
    name: "Resend",
    use: "Keeps the iOS waitlist and sends its emails",
    terms: "https://resend.com/legal/terms-of-service",
    privacy: "https://resend.com/legal/privacy-policy"
  },
  { name: "Vercel", use: "Hosts the website and the web app", terms: "https://vercel.com/legal/terms", privacy: "https://vercel.com/legal/privacy-policy" },
  {
    name: "Anthropic",
    use: "Powers the full assistant in the web and Android apps, only when you’re signed in and ask",
    terms: "https://www.anthropic.com/legal/commercial-terms",
    privacy: "https://www.anthropic.com/legal/privacy"
  },
  {
    name: "Cloudflare Turnstile",
    use: "Checks that a person, not a bot, is signing in, signing up or resetting a password with an email address, and on the iOS waitlist when switched on",
    terms: "https://www.cloudflare.com/website-terms/",
    privacy: "https://www.cloudflare.com/turnstile-privacy-policy/"
  },
  {
    name: "Google",
    use: "Sign in with Google, and Google Play for the Android app",
    terms: "https://play.google.com/about/play-terms/",
    privacy: "https://policies.google.com/privacy"
  },
  {
    name: "Apple",
    use: "Sign in with Apple, TestFlight and the App Store for the iPhone app",
    terms: "https://www.apple.com/legal/internet-services/itunes/",
    privacy: "https://www.apple.com/legal/privacy/"
  },
  {
    name: "Instructure (Canvas)",
    use: "Only if you connect your Canvas calendar feed",
    privacy: "https://www.instructure.com/policies/privacy"
  }
];
