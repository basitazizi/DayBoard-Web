"use client";

export default function GlobalError({ reset }: { error: Error; reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, background: "#fff", color: "#1d1d1f", fontFamily: "system-ui, sans-serif" }}>
        <main style={{ maxWidth: 640, margin: "0 auto", padding: "120px 20px" }}>
          <h1 style={{ fontSize: 40, fontWeight: 500, letterSpacing: "-0.03em", margin: 0 }}>Something went wrong.</h1>
          <p style={{ color: "#55555b", lineHeight: 1.6 }}>DayBoard&rsquo;s website hit a problem. Please try again.</p>
          <button type="button" onClick={reset} style={{ marginTop: 16, height: 48, padding: "0 22px", borderRadius: 999, border: 0, background: "#0a0a0a", color: "#fff", fontSize: 16, cursor: "pointer" }}>
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
