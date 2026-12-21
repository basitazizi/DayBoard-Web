"use client";

export default function GlobalError({ reset }: { error: Error; reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, background: "#000", color: "#f5f5f7", fontFamily: "system-ui, sans-serif" }}>
        <main style={{ maxWidth: 640, margin: "0 auto", padding: "120px 20px" }}>
          <h1 style={{ fontSize: 40, fontWeight: 500, letterSpacing: "-0.03em", margin: 0 }}>Something went wrong.</h1>
          <p style={{ color: "#a1a1a6", lineHeight: 1.6 }}>DayBoard&rsquo;s website hit a problem. Please try again.</p>
          <button type="button" onClick={reset} style={{ marginTop: 16, height: 48, padding: "0 22px", borderRadius: 999, border: 0, background: "#fff", color: "#000", fontSize: 16, cursor: "pointer" }}>
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
