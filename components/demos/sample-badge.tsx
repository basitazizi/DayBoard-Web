export function SampleBadge({ children = "Sample data" }: { children?: string }) {
  return <span className="rounded-full border border-[#3a3f4b] px-2 py-0.5 text-xs text-app-sub">{children}</span>;
}
