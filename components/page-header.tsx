import type { ReactNode } from "react";

export function PageHeader({ eyebrow, title, children }: { eyebrow?: string; title: ReactNode; children?: ReactNode }) {
  return (
    <div className="wrap pb-14 pt-16 md:pb-20 md:pt-28">
      {eyebrow && <p className="mb-4 text-[15px] text-silver">{eyebrow}</p>}
      <h1 className="display max-w-[14ch] text-[clamp(3rem,2rem+5vw,6rem)] text-white">{title}</h1>
      {children && <div className="lede mt-6 max-w-[60ch]">{children}</div>}
    </div>
  );
}
