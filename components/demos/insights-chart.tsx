/** Sample focus minutes for one week. Static, labelled, and drawn without a chart library. */
const WEEK = [
  ["Tue", 95],
  ["Wed", 140],
  ["Thu", 60],
  ["Fri", 120],
  ["Sat", 30],
  ["Sun", 75],
  ["Mon", 150]
] as const;
const MAX = 150;
const GOAL = 120;

export function InsightsChart() {
  const summary = WEEK.map(([d, m]) => `${d} ${m} minutes`).join(", ");
  return (
    <figure className="max-w-[520px] rounded-2xl border border-app-line bg-app-bg px-5 pb-4 pt-5 sm:px-[22px]">
      <figcaption className="flex justify-between text-sm text-app-sub">
        <span className="font-semibold text-app-text">Focus time by day</span>
        <span>Goal 2h a day</span>
      </figcaption>
      <div role="img" aria-label={`Sample focus time: ${summary}. Goal 120 minutes.`} className="relative mt-5 flex h-40 items-end gap-2 border-b border-app-line sm:gap-3">
        <span aria-hidden="true" className="absolute inset-x-0 border-t border-dashed border-app-line-strong" style={{ bottom: `${(GOAL / MAX) * 100}%` }} />
        {WEEK.map(([d, m], i) => (
          <span
            key={d}
            className="grow-y flex-1 rounded-t-md rounded-b-sm"
            style={{ height: `${(m / MAX) * 100}%`, background: m >= GOAL ? "var(--color-green)" : "var(--color-blue)", animationDelay: `${i * 50}ms` }}
          />
        ))}
      </div>
      <div aria-hidden="true" className="mt-2 flex gap-2 text-xs text-app-sub sm:gap-3">
        {WEEK.map(([d]) => (
          <span key={d} className="flex-1 text-center">
            {d}
          </span>
        ))}
      </div>
    </figure>
  );
}
