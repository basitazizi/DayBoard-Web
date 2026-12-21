"use client";

import Link from "next/link";
import { useId, useRef, useState } from "react";
import { waitlistSchema } from "@/lib/waitlist/schema";
import { Turnstile } from "./turnstile";

type View = "idle" | "sending" | "success" | "error";

/**
 * mode "live": posts to /api/waitlist (only rendered when the server says the waitlist is open).
 * mode "preview": for local review only. Nothing leaves the browser; success is simulated.
 */
export function WaitlistForm({ mode, siteKey }: { mode: "live" | "preview"; siteKey?: string }) {
  const [view, setView] = useState<View>("idle");
  const [message, setMessage] = useState("");
  const [token, setToken] = useState(mode === "preview" ? "preview" : "");
  const [resetKey, setResetKey] = useState(0);
  const emailRef = useRef<HTMLInputElement>(null);
  const ids = { email: useId(), name: useId(), consent: useId(), err: useId() };

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const input = {
      email: String(fd.get("email") ?? ""),
      firstName: String(fd.get("firstName") ?? ""),
      consent: fd.get("consent") === "on",
      turnstileToken: token,
      company: String(fd.get("company") ?? "")
    };
    const check = waitlistSchema.safeParse(input);
    if (!check.success) {
      setView("error");
      setMessage(check.error.issues[0]?.message ?? "Check the form and try again.");
      emailRef.current?.focus();
      return;
    }
    setView("sending");
    setMessage("");

    if (mode === "preview") {
      window.setTimeout(() => setView("success"), 900);
      return;
    }

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input)
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; message?: string };
      if (res.ok && data.ok) {
        setView("success");
      } else {
        setView("error");
        setMessage(data.message ?? "Something went wrong. Please try again.");
        setResetKey((k) => k + 1);
      }
    } catch {
      setView("error");
      setMessage("You seem to be offline. Check your connection and try again.");
      setResetKey((k) => k + 1);
    }
  }

  if (view === "success") {
    return (
      <div role="status" className="fade-in mt-10 max-w-[520px] rounded-[20px] border border-line bg-[#0b0b0b] p-7">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--color-green)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="5" width="18" height="14" rx="3" />
          <path d="M3.5 7l8.5 6 8.5-6" />
        </svg>
        <h2 className="mt-3.5 text-[28px] font-medium tracking-[-0.03em] text-white">Check your inbox.</h2>
        <p className="mt-2.5 leading-relaxed text-mute">
          If that address can join the list, we&rsquo;ve sent a link to confirm it. You&rsquo;re not on the list until you click it. The link expires in 24
          hours.
        </p>
        <button
          type="button"
          onClick={() => {
            setView("idle");
            setResetKey((k) => k + 1);
          }}
          className="text-link mt-4 text-[15px] text-white"
        >
          Use a different email
        </button>
      </div>
    );
  }

  const invalid = view === "error";
  const fieldClass =
    "h-[52px] w-full rounded-[14px] border bg-[#0b0b0b] px-4 text-base text-white placeholder:text-[#6e6e73] transition-[border-color,box-shadow] focus:border-silver focus:shadow-[0_0_0_3px_rgba(192,192,192,.18)] focus:outline-none";

  return (
    <form onSubmit={submit} noValidate className="mt-8 max-w-[520px] md:mt-10" aria-describedby={ids.err}>
      <div className="grid gap-3">
        <label htmlFor={ids.email} className="grid gap-2 text-sm text-silver">
          <span>Email</span>
          <input
            ref={emailRef}
            id={ids.email}
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            spellCheck={false}
            required
            maxLength={254}
            placeholder="you@school.edu"
            aria-invalid={invalid}
            className={`${fieldClass} ${invalid ? "border-rose" : "border-[#2a2a2a]"}`}
          />
        </label>
        <label htmlFor={ids.name} className="grid gap-2 text-sm text-silver">
          <span>
            First name <span className="text-[#8a8a8e]">(optional)</span>
          </span>
          <input id={ids.name} name="firstName" type="text" autoComplete="given-name" maxLength={50} className={`${fieldClass} border-[#2a2a2a]`} />
        </label>
      </div>

      {/* Honeypot, hidden from people and screen readers. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Company
          <input name="company" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <label htmlFor={ids.consent} className="mt-5 flex items-start gap-3 text-sm leading-relaxed text-mute">
        <input id={ids.consent} name="consent" type="checkbox" required className="mt-0.5 size-5 shrink-0 accent-white" />
        <span>
          Email me about the DayBoard iPhone beta and launch. Nothing else. I can unsubscribe from any email. See the{" "}
          <Link href="/privacy" className="text-white underline underline-offset-[3px]">
            Privacy Policy
          </Link>
          .
        </span>
      </label>

      <div className="mt-5">
        {mode === "live" && siteKey ? (
          <Turnstile siteKey={siteKey} onToken={setToken} resetKey={resetKey} />
        ) : (
          <div className="flex h-[65px] w-full max-w-[300px] items-center justify-center rounded-lg border border-dashed border-line-strong text-xs text-[#8a8a8e]">
            Security check appears here
          </div>
        )}
      </div>

      <p id={ids.err} role="alert" className="mt-3.5 min-h-5 text-sm text-[#ff9db3]">
        {invalid ? message : ""}
      </p>

      <button type="submit" disabled={view === "sending"} className="btn btn-primary mt-1.5 w-full sm:w-auto">
        {view === "sending" && (
          <svg className="spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="3" strokeLinecap="round" aria-hidden="true">
            <path d="M12 3a9 9 0 1 0 9 9" />
          </svg>
        )}
        {view === "sending" ? "Sending…" : "Join the waitlist"}
      </button>
    </form>
  );
}
