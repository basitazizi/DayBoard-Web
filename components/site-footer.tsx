import Link from "next/link";
import { LogoMark } from "./logo";
import { FOOTER_NAV } from "@/lib/nav";
import { COMPANY } from "@/lib/site";

export function SiteFooter() {
  const year = 2026;
  return (
    <footer className="border-t border-[#1f1f1f] pb-10 pt-14 text-sm md:pt-16">
      <div className="wrap grid gap-10 md:grid-cols-[2fr_repeat(4,1fr)] md:gap-8">
        <div>
          <Link href="/" className="inline-flex items-center gap-2.5 text-base font-semibold text-white">
            <LogoMark size={24} />
            DayBoard
          </Link>
          <p className="mt-3.5 leading-relaxed text-mute-2">
            A product of{" "}
            <a href={COMPANY.url} className="text-silver underline underline-offset-[3px]">
              {COMPANY.name}
            </a>
            .
          </p>
        </div>
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:contents">
          {FOOTER_NAV.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h2 className="pb-1 font-medium text-white">{col.title}</h2>
              <ul>
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="block py-1.5 text-mute-2 transition-colors hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <nav aria-label="Stay connected">
            <h2 className="pb-1 font-medium text-white">Stay connected</h2>
            <ul>
              <li>
                <Link href="/ios-waitlist" className="block py-1.5 text-mute-2 transition-colors hover:text-white">
                  iOS waitlist
                </Link>
              </li>
              <li>
                <a href={COMPANY.url} className="block py-1.5 text-mute-2 transition-colors hover:text-white">
                  arvylin.com
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </div>
      <div className="wrap mt-14">
        <div className="flex flex-col gap-2 border-t border-[#161616] pt-5 text-[13px] text-mute-2 md:flex-row md:justify-between">
          <p>
            DayBoard — A product of {COMPANY.name}. © {year} {COMPANY.name}.
          </p>
          <p>Not affiliated with Apple, Google or Instructure.</p>
        </div>
      </div>
    </footer>
  );
}
