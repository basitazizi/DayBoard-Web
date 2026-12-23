"use client";

import { useEffect, useRef, useState } from "react";

const STEPS = ["Take a photo", "Read on your iPhone", "Review", "Added"] as const;

/** Sample items, shaped like Smart Scan's review screen. Illustration only. */
const FOUND = [
  { key: "a", title: "Chemistry", sub: "Mon Wed Fri, 9 AM, SH 204", match: "Matches your class CHEM 101", color: "var(--color-teal)" },
  { key: "b", title: "Calculus II", sub: "Tue Thu, 11 AM, MB 3", match: "Matches your class MATH 152", color: "var(--color-blue)" },
  { key: "c", title: "Intro Psych", sub: "Mon Wed, 12:30 PM, HU 2", match: "New class", color: "var(--color-violet-text)" },
  { key: "d", title: "Calc problem set 8", sub: "Due Friday, 11:59 PM", match: "Assignment for Calculus II", color: "var(--color-blue)" }
] as const;

type Key = (typeof FOUND)[number]["key"];

function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function SmartScanDemo() {
  const [step, setStep] = useState(2);
  const [selected, setSelected] = useState<Record<Key, boolean>>({ a: true, b: true, c: true, d: true });
  const timers = useRef<number[]>([]);

  const clear = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };
  useEffect(() => clear, []);

  const goTo = (i: number) => {
    clear();
    setStep(i);
  };
  const play = () => {
    clear();
    if (prefersReducedMotion()) return setStep(2);
    setStep(0);
    timers.current = [window.setTimeout(() => setStep(1), 700), window.setTimeout(() => setStep(2), 2600)];
  };

  const count = FOUND.filter((f) => selected[f.key]).length;
  const added = step === 3;

  return (
    <div>
      <ol className="mt-12 grid grid-cols-2 gap-x-2 gap-y-4 sm:grid-cols-4">
        {STEPS.map((label, i) => (
          <li key={label}>
            <button
              type="button"
              onClick={() => goTo(i)}
              aria-current={i === step ? "step" : undefined}
              className="w-full border-t-2 pt-3.5 text-left transition-colors"
              style={{ borderColor: i <= step ? "var(--color-violet)" : "var(--color-line)", color: i <= step ? "var(--color-fg)" : "var(--color-mute-2)" }}
            >
              <span className="text-[13px] tabular-nums">{i + 1}</span>
              <span className="mt-1 block text-[15px] font-medium sm:text-base">{label}</span>
            </button>
          </li>
        ))}
      </ol>

      <div className="mt-8 grid gap-4 md:grid-cols-2 md:gap-6">
        <div className="relative hidden h-[420px] items-center justify-center overflow-hidden rounded-3xl border border-line-soft bg-surface md:flex">
          <div className="relative w-[min(420px,86%)] -rotate-[2.5deg] rounded-md bg-[#f4f1e8] px-5 py-[18px] text-[13px] text-[#222] shadow-[0_24px_50px_-20px_var(--cast)]">
            <div className="mb-2.5 font-bold">Spring timetable (sample)</div>
            <table className="w-full border-collapse tabular-nums">
              <tbody>
                <tr className="border-b border-[#bbb]"><td className="py-1.5">CHEM 101 Chemistry</td><td>Mon Wed Fri</td><td>9:00</td><td>SH 204</td></tr>
                <tr className="border-b border-[#bbb]"><td className="py-1.5">MATH 152 Calc II</td><td>Tue Thu</td><td>11:00</td><td>MB 3</td></tr>
                <tr className="border-b border-[#bbb]"><td className="py-1.5">PSYC 100 Intro Psych</td><td>Mon Wed</td><td>12:30</td><td>HU 2</td></tr>
                <tr><td className="py-1.5">Calc problem set 8</td><td>due Fri</td><td>23:59</td><td /></tr>
              </tbody>
            </table>
            {step === 1 && (
              <div
                aria-hidden="true"
                className="sweep absolute -inset-x-2.5 top-0 h-0.5 bg-violet shadow-[0_0_24px_6px_rgba(143,124,255,.45)]"
                style={{ ["--sweep" as string]: "150px" }}
              />
            )}
          </div>
          <p className="absolute bottom-4 left-5 text-[13px] text-mute-2">{step === 1 ? "Reading text and table layout" : "Sample photo"}</p>
        </div>

        <div className="flex min-h-[420px] flex-col rounded-3xl border border-app-line bg-app-bg p-4 sm:p-6">
          {step >= 2 ? (
            <>
              <div className="flex items-baseline justify-between">
                <span className="text-lg font-semibold text-app-text">Found 4 items</span>
                <span className="text-[13px] text-app-sub">Tick what to add</span>
              </div>
              <ul className="mt-4 grid gap-2">
                {FOUND.map((f, i) => (
                  <li key={f.key} className="fade-in" style={{ animationDelay: `${i * 60}ms` }}>
                    <label className="flex cursor-pointer items-center gap-3 rounded-[14px] border border-app-line bg-app-card px-3.5 py-3 sm:gap-3.5">
                      <input
                        type="checkbox"
                        checked={selected[f.key]}
                        onChange={(e) => {
                          setSelected((s) => ({ ...s, [f.key]: e.target.checked }));
                          if (added) setStep(2);
                        }}
                        className="size-5 shrink-0 accent-violet"
                      />
                      <span className="h-8 w-1 shrink-0 rounded-sm" style={{ background: f.color }} />
                      <span className="min-w-0 flex-1">
                        <span className="block text-[15px] font-semibold text-app-text">{f.title}</span>
                        <span className="block text-[13px] text-app-sub">{f.sub}</span>
                        <span className="mt-0.5 block text-xs font-semibold sm:hidden" style={{ color: f.color }}>
                          {f.match}
                        </span>
                      </span>
                      <span className="hidden max-w-[150px] text-right text-xs font-semibold sm:block" style={{ color: f.color }}>
                        {f.match}
                      </span>
                    </label>
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-4">
                <span role="status" className="text-sm text-app-sub">
                  {added ? `${count} added to your DayBoard` : "Nothing is saved until you add it."}
                </span>
                <button
                  type="button"
                  onClick={() => setStep(added ? 2 : 3)}
                  disabled={!added && count === 0}
                  className="h-11 rounded-xl bg-fg px-[18px] font-medium text-ink transition-transform active:scale-[0.97] disabled:opacity-50"
                >
                  {added ? "Undo" : `Add ${count} ${count === 1 ? "item" : "items"}`}
                </button>
              </div>
            </>
          ) : (
            <div className="m-auto text-center text-[15px] leading-relaxed text-app-sub">
              <p role="status">{step === 0 ? "Take a photo or pick one from Photos." : "Reading the photo on this iPhone…"}</p>
              <button
                type="button"
                onClick={play}
                className="mt-[18px] h-11 rounded-xl border border-line-strong bg-ink-2 px-[18px] text-fg transition-transform active:scale-[0.97]"
              >
                Play the demo
              </button>
            </div>
          )}
        </div>
      </div>
      <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-[13px] text-mute-2">An illustration with sample data, not a screenshot. Nothing is scanned or saved on this page.</p>
        {step >= 2 && (
          <button type="button" onClick={play} className="text-link text-sm text-fg">
            Play the demo again
          </button>
        )}
      </div>
    </div>
  );
}
