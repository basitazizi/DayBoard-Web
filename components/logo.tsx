/** The DayBoard mark, drawn exactly as the app's icon.svg. Not redrawn or restyled. */
export function LogoMark({ size = 26 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="shrink-0" style={{ borderRadius: "23.5%", boxShadow: "0 0 0 1px var(--logo-ring)" }}>
      <rect width="64" height="64" rx="15" fill="#fff" />
      <g fill="#0d0d0f" stroke="#0d0d0f">
        <rect x="15" y="15" width="9" height="9" rx="3" stroke="none" />
        <rect x="15" y="27.5" width="9" height="9" rx="3" stroke="none" />
        <rect x="15" y="40" width="9" height="9" rx="3" stroke="none" />
        <path d="M28 15h3.5c9.4 0 17 7.6 17 17s-7.6 17-17 17H28" fill="none" strokeWidth="8" strokeLinecap="round" />
      </g>
    </svg>
  );
}
