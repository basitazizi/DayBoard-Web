import Link from "next/link";
import { APP_URL, IOS_STATUS, PLAY_URL } from "@/lib/site";

const ROWS = [
  {
    name: "Android",
    status: "On Google Play",
    dot: "var(--color-green)",
    statusColor: "text-green",
    text: "The full DayBoard on your Android phone, installed from Google Play.",
    more: "/android",
    action: { href: PLAY_URL, label: "Get it on Google Play", primary: true, external: true }
  },
  {
    name: "Web",
    status: "In your browser",
    dot: "var(--color-fg)",
    statusColor: "text-fg",
    text: "DayBoard on any computer, plus the wall display. Nothing to install.",
    more: "/web-app",
    action: { href: APP_URL, label: "Open DayBoard", primary: false, external: true }
  },
  {
    name: "iPhone",
    status: IOS_STATUS,
    dot: null,
    statusColor: "text-silver",
    text: "Native app with widgets, Live Activities and Smart Scan. Not on the App Store yet.",
    more: "/ios",
    action: { href: "/waitlist", label: "Join iOS Waitlist", primary: false, external: false }
  }
] as const;

export function PlatformRows() {
  return (
    <div className="border-t border-line">
      {ROWS.map((r) => (
        <div
          key={r.name}
          className="grid gap-x-6 gap-y-2 border-b border-line py-6 md:grid-cols-[200px_220px_minmax(0,1fr)_auto] md:items-center md:py-7"
        >
          <h3 className="text-[22px] font-medium tracking-[-0.02em] md:text-[28px]">
            <Link href={r.more} className="hover:text-silver">
              {r.name}
            </Link>
          </h3>
          <p className={`inline-flex items-center gap-2 text-[13px] md:text-sm ${r.statusColor}`}>
            {r.dot && <span aria-hidden="true" className="size-[7px] rounded-full" style={{ background: r.dot }} />}
            {r.status}
          </p>
          <p className="text-[15px] leading-relaxed text-mute md:text-base">{r.text}</p>
          {r.action.external ? (
            <a href={r.action.href} className={`btn mt-3 md:mt-0 md:justify-self-end ${r.action.primary ? "btn-primary" : "btn-secondary"}`}>
              {r.action.label}
            </a>
          ) : (
            <Link href={r.action.href} className={`btn mt-3 md:mt-0 md:justify-self-end ${r.action.primary ? "btn-primary" : "btn-secondary"}`}>
              {r.action.label}
            </Link>
          )}
        </div>
      ))}
    </div>
  );
}
