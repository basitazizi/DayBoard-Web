import { ImageResponse } from "next/og";

export const alt = "DayBoard. Your day. In focus.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, background: "radial-gradient(60% 70% at 70% 60%, #2a2a2a 0%, #000 70%)", color: "#fff" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 36, fontWeight: 600 }}>
          <svg width="56" height="56" viewBox="0 0 64 64">
            <rect width="64" height="64" rx="15" fill="#fff" />
            <rect x="15" y="15" width="9" height="9" rx="3" fill="#0d0d0f" />
            <rect x="15" y="27.5" width="9" height="9" rx="3" fill="#0d0d0f" />
            <rect x="15" y="40" width="9" height="9" rx="3" fill="#0d0d0f" />
            <path d="M28 15h3.5c9.4 0 17 7.6 17 17s-7.6 17-17 17H28" fill="none" stroke="#0d0d0f" strokeWidth="8" strokeLinecap="round" />
          </svg>
          DayBoard
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 128, fontWeight: 500, letterSpacing: "-0.05em", lineHeight: 0.95 }}>
          <span>Your day.</span>
          <span>In focus.</span>
        </div>
        <div style={{ fontSize: 28, color: "#a1a1a6" }}>A product of Arvylin</div>
      </div>
    ),
    size
  );
}
