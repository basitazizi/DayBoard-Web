import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { CONTACT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy & Security",
  description: "How DayBoard protects your plans: no ads, no tracking, per-person data access, a private Canvas link and on-device Smart Scan.",
  alternates: { canonical: "/privacy-security" }
};

const POINTS = [
  ["Free, with no ads", "DayBoard doesn’t sell your information, show ads, or track you across other apps or websites."],
  ["No account needed", "Use DayBoard without signing in and your plans are stored on your device, not in our database."],
  ["Only you can read your records", "With an account, the database enforces row-level security: each person can read and change only their own data."],
  ["Encrypted in transit", "Everything between your device and DayBoard travels over HTTPS."],
  ["Your Canvas link stays private", "It works like a password, so it’s stored on the server and never shown again. Disconnect it any time."],
  ["Scans stay on your iPhone", "Smart Scan reads photos on the device with Apple’s Vision framework. The photo isn’t uploaded."],
  ["The assistant only when you ask", "Nothing is sent to the AI provider unless you’re signed in and ask an open question or add from a photo."],
  ["Bots kept out", "Email sign-up uses Cloudflare Turnstile to tell people from bots. The iOS waitlist uses hidden checks and rate limits."],
  ["Leave whenever you like", "Download a backup, or delete your account and everything in it from Settings, straight away."]
] as const;

export default function PrivacySecurityPage() {
  return (
    <>
      <PageHeader title="Your plans are yours.">
        <p>What DayBoard does to protect your information, in plain words. The full detail is in the <Link href="/privacy" className="text-link text-white">Privacy Policy</Link>.</p>
      </PageHeader>
      <div className="wrap pb-24">
        <dl className="grid gap-x-12 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {POINTS.map(([t, d]) => (
            <div key={t} className="border-t border-line pt-4">
              <dt className="text-[17px] font-medium text-white">{t}</dt>
              <dd className="mt-2 leading-relaxed text-mute">{d}</dd>
            </div>
          ))}
        </dl>
      </div>
      <section aria-labelledby="report-h" className="wrap pb-28">
        <h2 id="report-h" className="heading-sm text-white">Found a security problem?</h2>
        <p className="lede mt-4 max-w-[60ch]">
          Please tell us privately at <a href={`mailto:${CONTACT_EMAIL}?subject=Security%20report`} className="text-link text-white">{CONTACT_EMAIL}</a>{" "}
          before sharing it publicly, and don&rsquo;t access other people&rsquo;s data while testing. We&rsquo;ll reply as soon as we can.
        </p>
        <p className="mt-6 max-w-[60ch] text-sm leading-relaxed text-mute-2">
          No system is perfectly secure. We work to protect your information but can&rsquo;t promise that nothing will ever go wrong.
        </p>
      </section>
    </>
  );
}
