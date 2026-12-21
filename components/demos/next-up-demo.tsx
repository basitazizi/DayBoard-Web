"use client";

import { useId, useState } from "react";
import { formatCountdown, formatTime } from "@/lib/time";
import { SampleBadge } from "./sample-badge";

/** A sample school day. Nothing here comes from, or is sent to, a real account. */
const DAY = [
  { start: 540, end: 615, title: "Chemistry", place: "Science Hall 204", color: "var(--color-teal)", tag: "Class" },
  { start: 660, end: 735, title: "Calculus II", place: "Math Building 3", color: "var(--color-blue)", tag: "Class" },
  { start: 840, end: 915, title: "Biology", place: "Life Sciences 112", color: "var(--color-amber)", tag: "Class" },
  { start: 960, end: 1010, title: "Study: Biology midterm", place: "Planned for you", color: "var(--color-amber)", tag: "Study" },
  { start: 1080, end: 1140, title: "Gym", place: "", color: "var(--color-green)", tag: "Event" }
];
const DUE = { title: "Finish Calc problem set 7", sub: "Calculus II, due", color: "var(--color-blue)" };
const QUICK = [515, 570, 850, 1290];

function span(s: number, e: number, place: string) {
  return `${formatTime(s)} – ${formatTime(e)}${place ? " · " + place : ""}`;
}

export function NextUpDemo() {
  const [now, setNow] = useState(515);
  const sliderId = useId();

  const active = DAY.find((d) => d.start <= now && now < d.end);
  const next = DAY.find((d) => d.start > now);
  const up = active
    ? { label: "HAPPENING NOW", title: active.title, detail: span(active.start, active.end, active.place) }
    : next
      ? { label: `UP NEXT · STARTS IN ${formatCountdown(next.start - now).toUpperCase()}`, title: next.title, detail: span(next.start, next.end, next.place) }
      : { label: "UP NEXT · TOMORROW", title: "Chemistry", detail: "9 AM – 10:15 AM · Science Hall 204" };
  const greeting = now < 720 ? "Good morning" : now < 1020 ? "Good afternoon" : "Good evening";

  return (
    <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,420px)_minmax(0,1fr)] lg:gap-[72px]">
      <div>
        <h2 id="next-h" className="heading text-white">Know what&rsquo;s next.</h2>
        <p className="lede mt-5 text-silver">
          Open DayBoard and the first thing you see is what comes next, with a countdown. Your classes, study sessions, tasks and deadlines sit on one
          timeline below it.
        </p>

        <div className="mt-10 hidden sm:block">
          <label htmlFor={sliderId} className="flex justify-between text-sm text-mute-2">
            <span>Move through the day</span>
            <span className="tabular-nums text-white">{formatTime(now)}</span>
          </label>
          <input
            id={sliderId}
            type="range"
            min={420}
            max={1439}
            step={5}
            value={now}
            onChange={(e) => setNow(Number(e.target.value))}
            aria-valuetext={formatTime(now)}
            className="mt-3 w-full accent-white"
          />
        </div>

        <div role="group" aria-label="Pick a time of day" className="mt-6 flex gap-1.5 sm:hidden">
          {QUICK.map((m) => (
            <button
              key={m}
              type="button"
              aria-pressed={m === now}
              onClick={() => setNow(m)}
              className="h-11 min-w-0 flex-1 rounded-full border border-line-strong px-1 text-sm tabular-nums transition-colors active:scale-95 aria-pressed:border-white aria-pressed:bg-white aria-pressed:text-black"
            >
              {formatTime(m)}
            </button>
          ))}
        </div>
      </div>

      <div className="min-w-0 rounded-3xl border border-app-line bg-app-bg p-4 shadow-[0_40px_80px_-40px_rgba(0,0,0,1)] sm:p-5">
        <div className="flex items-baseline justify-between px-1.5 pb-4">
          <span className="text-lg font-semibold tracking-[-0.02em] text-app-text sm:text-[22px]">{greeting}</span>
          <SampleBadge>Sample day</SampleBadge>
        </div>
        <div className="rounded-[18px] bg-[linear-gradient(110deg,#2a2e38,#4a4f5c)] px-5 py-5 sm:px-6">
          <div className="text-[11px] font-semibold tracking-[0.08em] text-[#c9ccd4] sm:text-xs">{up.label}</div>
          <div className="mt-1.5 text-2xl font-semibold tracking-[-0.02em] text-white sm:text-[30px]">{up.title}</div>
          <div className="mt-1 text-sm tabular-nums text-[#d6d8de] sm:text-base">{up.detail}</div>
        </div>
        <ul className="mt-3.5 rounded-[18px] border border-[#2a2e38] bg-app-card px-4 py-2 sm:px-5">
          {DAY.map((d) => (
            <li
              key={d.title}
              className="flex items-center gap-3 border-b border-app-line py-3 transition-opacity duration-300 sm:gap-4"
              style={{ opacity: d.end <= now ? 0.38 : 1 }}
            >
              <span className="w-[62px] shrink-0 text-[13px] font-semibold tabular-nums text-app-text sm:w-[74px] sm:text-sm">{formatTime(d.start)}</span>
              <span className="h-[34px] w-1 shrink-0 rounded-sm" style={{ background: d.color }} />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[15px] font-semibold text-app-text">{d.title}</span>
                <span className="block truncate text-[13px] text-app-sub">{span(d.start, d.end, d.place)}</span>
              </span>
              <span className="hidden text-xs font-semibold sm:block" style={{ color: d.color }}>
                {d.tag}
              </span>
            </li>
          ))}
          <li className="flex items-center gap-3 py-3 sm:gap-4">
            <span className="w-[62px] shrink-0 text-[13px] font-semibold tabular-nums text-app-text sm:w-[74px] sm:text-sm">11:59 PM</span>
            <span className="h-[34px] w-1 shrink-0 rounded-sm" style={{ background: DUE.color }} />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[15px] font-semibold text-app-text">{DUE.title}</span>
              <span className="block truncate text-[13px] text-app-sub">{DUE.sub}</span>
            </span>
            <span className="hidden text-xs font-semibold sm:block" style={{ color: DUE.color }}>
              Task
            </span>
          </li>
        </ul>
      </div>
    </div>
  );
}
