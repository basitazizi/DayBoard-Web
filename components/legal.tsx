import type { ReactNode } from "react";
import { LEGAL_REVIEWED, LEGAL_UPDATED } from "@/lib/site";

export function LegalPage({ title, intro, updated = LEGAL_UPDATED, children }: { title: string; intro?: ReactNode; updated?: string; children: ReactNode }) {
  return (
    <article className="wrap pb-28 pt-16 md:pt-28">
      <h1 className="display max-w-[16ch] text-[clamp(2.75rem,2rem+3.5vw,4.5rem)] text-white">{title}</h1>
      <p className="mt-5 text-sm text-mute-2">
        Last updated {updated}. We may change this page at any time; the date shows the latest version.
      </p>
      {!LEGAL_REVIEWED && (
        <p role="note" className="mt-6 max-w-[68ch] rounded-2xl border border-dashed border-line-strong px-5 py-4 text-sm leading-relaxed text-silver">
          Draft for review. This page has not been approved yet and may change before DayBoard&rsquo;s website launches.
        </p>
      )}
      {intro && <div className="lede mt-8 max-w-[68ch]">{intro}</div>}
      <div className="prose-legal mt-4">{children}</div>
    </article>
  );
}
