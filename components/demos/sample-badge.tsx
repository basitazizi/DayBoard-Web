export function SampleBadge({ children = "Sample data" }: { children?: string }) {
  return <span className="rounded-full border border-app-line-strong px-2 py-0.5 text-xs text-app-sub">{children}</span>;
}
