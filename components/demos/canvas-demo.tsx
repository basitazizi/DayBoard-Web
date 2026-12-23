"use client";

import { useState } from "react";

const FEED = [
  "Lab 5 report [CHEM 101 Spring 2027], due Feb 4, 5:00 PM",
  "Problem set 9 [MATH 152 Spring 2027], due Feb 5, 11:59 PM",
  "Midterm exam [BIO 110 Spring 2027], Feb 10, 10:00 AM",
  "Reading response 3 [ENG 210 Spring 2027], due Feb 6, 9:00 AM"
];

const IMPORTED = [
  { title: "Lab 5 report", course: "Chemistry", due: "Wed 5 PM", color: "var(--color-teal)", dueColor: "var(--color-amber)" },
  { title: "Problem set 9", course: "Calculus II", due: "Thu 11:59 PM", color: "var(--color-blue)", dueColor: "var(--color-app-sub)" },
  { title: "Reading response 3", course: "English Lit", due: "Fri 9 AM", color: "var(--color-rose)", dueColor: "var(--color-app-sub)" },
  { title: "Midterm exam", course: "Biology, exam", due: "Feb 10", color: "var(--color-amber)", dueColor: "var(--color-app-sub)" }
];

export function CanvasDemo() {
  const [imported, setImported] = useState(false);
  return (
    <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,440px)_minmax(0,1fr)] lg:gap-[72px]">
      <div className="lg:sticky lg:top-32">
        <h2 id="canvas-h" className="heading text-fg">Canvas assignments, in your planner.</h2>
        <p className="lede mt-5 text-silver">
          Paste your Canvas calendar feed link once. DayBoard brings in titles, due dates, the class and a link back, and checks for changes every day.
          Grades, submissions and files stay in Canvas.
        </p>
        <button type="button" onClick={() => setImported((v) => !v)} aria-pressed={imported} className="btn btn-secondary mt-8">
          {imported ? "Reset the sample" : "Import the sample feed"}
        </button>
        <p className="mt-4 text-[13px] text-mute-2">Works with the calendar feed Canvas gives every student. DayBoard isn&rsquo;t affiliated with Instructure.</p>
      </div>
      <div className="grid min-w-0 gap-4">
        <div className="rounded-[18px] border border-dashed border-line-strong px-5 py-[18px] text-sm tabular-nums text-mute-2">
          <div className="mb-2.5 text-silver">Sample Canvas feed</div>
          {FEED.map((l) => (
            <div key={l} className="py-0.5">
              {l}
            </div>
          ))}
        </div>
        <div className="rounded-[18px] border border-app-line bg-app-card px-5 py-[18px]">
          <div className="flex items-baseline justify-between gap-3">
            <span className="text-[17px] font-semibold text-app-text">Coming up</span>
            <span role="status" className="text-[13px] text-app-sub">
              {imported ? "Found 4 courses, 3 assignments, 1 exam" : "Nothing imported yet"}
            </span>
          </div>
          <ul className="mt-3">
            {imported &&
              IMPORTED.map((c, i) => (
                <li key={c.title} className="fade-in flex items-center gap-3 border-t border-app-line py-3 sm:gap-3.5" style={{ animationDelay: `${i * 60}ms` }}>
                  <span className="h-[34px] w-1 shrink-0 rounded-sm" style={{ background: c.color }} />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[15px] font-semibold text-app-text">{c.title}</span>
                    <span className="block text-[13px] text-app-sub">{c.course}</span>
                  </span>
                  <span title="Imported from Canvas" className="hidden rounded-full border border-app-line-strong px-2 py-0.5 text-[11px] font-semibold tracking-[0.04em] text-app-sub sm:inline">
                    CANVAS
                  </span>
                  <span className="w-[92px] text-right text-[13px] font-semibold tabular-nums sm:w-[120px]" style={{ color: c.dueColor }}>
                    {c.due}
                  </span>
                </li>
              ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
