import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { COMPANY, CONTACT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch about DayBoard: support, privacy requests and account deletion.",
  alternates: { canonical: "/contact" }
};

const TOPICS = [
  ["Help with DayBoard", "Tell us what you were trying to do, on which device, and what happened.", "DayBoard help"],
  ["Privacy questions and requests", "Access, correction or deletion of your data. Write from the email address on your account.", "DayBoard privacy request"],
  ["Delete my account", "If you can’t sign in to delete it yourself. Write from your account’s email address.", "Delete my DayBoard account"]
] as const;

export default function ContactPage() {
  return (
    <>
      <PageHeader title="Get in touch.">
        <p>
          DayBoard is made by {COMPANY.name}. The quickest way to reach us is email. We don&rsquo;t have a contact form, so nothing you send passes through
          this website.
        </p>
      </PageHeader>
      <div className="wrap pb-28">
        <a href={`mailto:${CONTACT_EMAIL}`} className="text-[clamp(1.25rem,0.9rem+1.6vw,2rem)] font-medium tracking-[-0.02em] text-white underline decoration-[#555] underline-offset-8 hover:decoration-white break-all">
          {CONTACT_EMAIL}
        </a>
        <ul className="mt-14 grid max-w-[1000px] gap-x-12 gap-y-8 md:grid-cols-3">
          {TOPICS.map(([t, d, subject]) => (
            <li key={t} className="border-t border-line pt-4">
              <h2 className="text-[17px] font-medium text-white">{t}</h2>
              <p className="mt-2 leading-relaxed text-mute">{d}</p>
              <a href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`} className="text-link mt-3 inline-block text-sm text-white">
                Email about this
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-14 text-mute">
          Looking for answers first? Try the <Link href="/faq" className="text-link text-white">FAQ</Link>.
        </p>
      </div>
    </>
  );
}
