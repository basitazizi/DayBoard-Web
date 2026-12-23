"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { LogoMark } from "./logo";
import { ThemeToggle } from "./theme-toggle";
import { MAIN_NAV } from "@/lib/nav";
import { APP_URL } from "@/lib/site";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const isCurrent = (href: string) => (href === "/" ? pathname === "/" : !href.includes("#") && pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-50 px-3 pt-2.5 md:px-6 md:pt-4">
      <nav aria-label="Main" className="glass mx-auto flex h-[52px] max-w-[1240px] items-center gap-2 rounded-2xl pl-3.5 pr-1.5 md:h-14 md:gap-7 md:rounded-[18px] md:pl-4 md:pr-2">
        <Link href="/" className="flex items-center gap-2.5 text-base font-semibold tracking-[-0.015em] text-fg">
          <LogoMark />
          DayBoard
        </Link>

        <ul className="hidden flex-1 gap-1 text-sm lg:flex">
          {MAIN_NAV.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isCurrent(item.href) ? "page" : undefined}
                className="block rounded-[10px] px-3 py-2 text-mute transition-colors hover:text-fg aria-[current=page]:bg-fg/[0.07] aria-[current=page]:text-fg"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="ml-auto flex items-center gap-1 lg:ml-0">
          <a href={APP_URL} className="hidden px-3 py-2 text-sm text-snow hover:text-silver sm:block">
            Open DayBoard
          </a>
          <ThemeToggle />
          <Link
            href="/waitlist"
            aria-current={pathname === "/waitlist" ? "page" : undefined}
            className="flex h-9 items-center rounded-[11px] bg-fg px-3 text-[13px] font-medium text-ink shadow-[inset_0_-1px_0_var(--btn-edge)] transition-transform active:scale-[0.97] md:h-10 md:rounded-xl md:px-4 md:text-sm"
          >
            Join iOS Waitlist
          </Link>
          <button
            ref={buttonRef}
            type="button"
            className="flex size-11 items-center justify-center rounded-xl lg:hidden"
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}
            </svg>
          </button>
        </div>
      </nav>

      <div id={menuId} hidden={!open} className="glass fade-in mx-auto mt-2 max-w-[1240px] rounded-2xl p-2 lg:hidden">
        <ul>
          {MAIN_NAV.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={() => setOpen(false)}
                aria-current={isCurrent(item.href) ? "page" : undefined}
                className="block rounded-[10px] px-3 py-3.5 text-[17px] text-silver aria-[current=page]:bg-fg/[0.06] aria-[current=page]:text-fg"
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li className="mt-1.5 border-t border-line pt-1.5">
            <a href={APP_URL} className="block rounded-[10px] px-3 py-3.5 text-[17px] text-fg">
              Open DayBoard
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
