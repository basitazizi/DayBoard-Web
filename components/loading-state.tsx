export function LoadingState() {
  return (
    <div className="wrap pb-32 pt-20 md:pt-32" aria-busy="true" aria-live="polite">
      <span className="sr-only">Loading…</span>
      <div aria-hidden="true" className="h-16 w-2/3 max-w-[560px] animate-pulse rounded-2xl bg-ink-2" />
      <div aria-hidden="true" className="mt-6 h-5 w-1/2 max-w-[420px] animate-pulse rounded-lg bg-ink-2" />
      <div aria-hidden="true" className="mt-3 h-5 w-2/5 max-w-[360px] animate-pulse rounded-lg bg-ink-2" />
    </div>
  );
}
