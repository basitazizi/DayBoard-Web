import type { ReactNode } from "react";
import { PageHeader } from "./page-header";

export function ProsePage({ eyebrow, title, intro, children }: { eyebrow?: string; title: ReactNode; intro?: ReactNode; children: ReactNode }) {
  return (
    <>
      <PageHeader eyebrow={eyebrow} title={title}>
        {intro}
      </PageHeader>
      <div className="wrap pb-28">
        <div className="prose-legal">{children}</div>
      </div>
    </>
  );
}

export function FeatureList({ items }: { items: readonly (readonly [string, string])[] }) {
  return (
    <dl className="grid gap-x-12 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
      {items.map(([t, d]) => (
        <div key={t} className="border-t border-line pt-4">
          <dt className="text-[17px] font-medium text-white">{t}</dt>
          <dd className="mt-2 leading-relaxed text-mute">{d}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Section({ id, title, children, intro }: { id?: string; title: string; intro?: ReactNode; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={id ? `${id}-h` : undefined} className="wrap pb-24 md:pb-32">
      <h2 id={id ? `${id}-h` : undefined} className="heading-sm max-w-[22ch] text-white">
        {title}
      </h2>
      {intro && <p className="lede mt-4 max-w-[60ch]">{intro}</p>}
      <div className="mt-10">{children}</div>
    </section>
  );
}
