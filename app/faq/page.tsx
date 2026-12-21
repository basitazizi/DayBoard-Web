import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { FAQ } from "@/lib/faq";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers to common questions about DayBoard: price, accounts, iPhone, Canvas, privacy and deleting your data.",
  alternates: { canonical: "/faq" }
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } }))
};

export default function FaqPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHeader title="Questions, answered." />
      <div className="wrap pb-28">
        <div className="max-w-[760px] border-t border-line">
          {FAQ.map(({ q, a }) => (
            <details key={q} className="group border-b border-line">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-4 text-[17px] font-medium text-white [&::-webkit-details-marker]:hidden">
                {q}
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" className="shrink-0 text-mute transition-transform duration-200 group-open:rotate-45">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </summary>
              <p className="max-w-[64ch] pb-6 leading-relaxed text-mute">{a}</p>
            </details>
          ))}
        </div>
        <p className="mt-10 text-mute">
          Something else? See <Link href="/support" className="text-link text-white">Support</Link> or{" "}
          <Link href="/contact" className="text-link text-white">contact us</Link>.
        </p>
      </div>
    </>
  );
}
