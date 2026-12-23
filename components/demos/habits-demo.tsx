"use client";

import { useState } from "react";

const HABITS = [
  { key: "r", name: "Read 20 minutes", base: 6 },
  { key: "w", name: "Drink water", base: 11 },
  { key: "g", name: "Gym", base: 2 }
] as const;

export function HabitsDemo() {
  const [done, setDone] = useState<Record<string, boolean>>({ r: true, w: false, g: false });
  return (
    <ul className="grid max-w-[480px] gap-2.5" aria-label="Sample habits">
      {HABITS.map((h) => {
        const on = !!done[h.key];
        const streak = h.base + (on ? 1 : 0);
        return (
          <li key={h.key} className="flex items-center gap-4 rounded-2xl border border-app-line bg-app-bg px-4 py-3.5">
            <span className="flex-1">
              <span className="block font-semibold text-app-text">{h.name}</span>
              <span className="block text-[13px] tabular-nums text-app-sub">{streak}-day streak</span>
            </span>
            <button
              type="button"
              aria-pressed={on}
              aria-label={`${on ? "Undo check-in for" : "Check in"} ${h.name}`}
              onClick={() => setDone((d) => ({ ...d, [h.key]: !on }))}
              className="flex size-11 items-center justify-center rounded-full border-2 transition-[background-color,border-color,transform] duration-200 active:scale-95"
              style={{ borderColor: on ? "var(--color-green)" : "var(--color-app-line-strong)", background: on ? "var(--color-green)" : "transparent" }}
            >
              {on && (
                <svg className="pop" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-ink)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
              )}
            </button>
          </li>
        );
      })}
    </ul>
  );
}
