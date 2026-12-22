"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { APP_URL } from "@/lib/site";
import { BETA_MESSAGE, betaSchema, emailSchema, nameSchema, reasonSchema, type BetaChoice } from "@/lib/waitlist/schema";
import { Turnstile } from "./turnstile";

type View = "idle" | "sending" | "success" | "error";
type Field = "email" | "beta" | "name" | "reason";

/**
 * mode "live": posts to /api/waitlist (only rendered when the server says the waitlist is open).
 * mode "preview": for local review only. Nothing leaves the browser; success is simulated.
 */
export function WaitlistForm({ mode, siteKey }: { mode: "live" | "preview"; siteKey?: string | null }) {
  const [view, setView] = useState<View>("idle");
  const [message, setMessage] = useState("");
  const [errField, setErrField] = useState<Field | null>(null);
  const [greet, setGreet] = useState("");
  const [joined, setJoined] = useState("");
  const [chosen, setChosen] = useState<BetaChoice>("yes");
  const [token, setToken] = useState("");
  const [resetKey, setResetKey] = useState(0);
  const openedAt = useRef(0);
  const emailRef = useRef<HTMLInputElement>(null);
  const betaRef = useRef<HTMLInputElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const reasonRef = useRef<HTMLTextAreaElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const ids = { email: useId(), beta: useId(), name: useId(), reason: useId(), err: useId() };

  useEffect(() => {
    openedAt.current = Date.now();
  }, []);

  useEffect(() => {
    if (view === "success") headingRef.current?.focus();
  }, [view]);

  function fail(msg: string, f: Field | null = "email") {
    setView("error");
    setMessage(msg);
    setErrField(f);
    ({ email: emailRef, beta: betaRef, name: nameRef, reason: reasonRef } as const)[f ?? "email"].current?.focus();
  }

  function clearError() {
    if (view === "error") {
      setView("idle");
      setMessage("");
      setErrField(null);
    }
  }

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (view === "sending") return;
    const fd = new FormData(e.currentTarget);
    const check = emailSchema.safeParse(String(fd.get("email") ?? ""));
    if (!check.success) return fail(check.error.issues[0]?.message ?? "Enter a full email address, like name@example.com.");
    const beta = betaSchema.safeParse(fd.get("beta"));
    if (!beta.success) return fail(BETA_MESSAGE, "beta");
    const name = nameSchema.safeParse(String(fd.get("name") ?? ""));
    if (!name.success) return fail(name.error.issues[0]?.message ?? "Check your name.", "name");
    const reason = reasonSchema.safeParse(String(fd.get("reason") ?? ""));
    if (!reason.success) return fail(reason.error.issues[0]?.message ?? "Check your reason.", "reason");
    if (mode === "live" && siteKey && !token) return fail("One moment: the security check is still loading. Try again in a second.", null);

    setView("sending");
    setMessage("");

    if (mode === "preview") {
      window.setTimeout(() => {
        setJoined(check.data);
        setGreet(name.data);
        setChosen(beta.data);
        setView("success");
      }, 900);
      return;
    }

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: check.data,
          beta: beta.data,
          name: name.data,
          reason: reason.data,
          turnstileToken: token,
          company: String(fd.get("company") ?? ""),
          elapsed: Math.max(0, Date.now() - openedAt.current)
        })
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; message?: string; field?: Field | null };
      if (res.ok && data.ok) {
        setJoined(check.data);
        setGreet(name.data);
        setChosen(beta.data);
        setView("success");
      } else {
        fail(data.message ?? "Something went wrong on our side, and nothing was saved. Please try again.", data.field ?? (res.status === 400 ? "email" : null));
        setResetKey((k) => k + 1);
      }
    } catch {
      fail("You seem to be offline. Check your connection and try again.");
      setResetKey((k) => k + 1);
    }
  }

  if (view === "success") {
    return (
      <div role="status" className="fade-in mt-9 max-w-[520px] rounded-[22px] border border-line bg-[#0a0a0a] p-6 sm:p-7">
        <span className="pop flex size-11 items-center justify-center rounded-full bg-[rgba(93,212,138,.12)]" aria-hidden="true">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--color-green)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        </span>
        <h2 ref={headingRef} tabIndex={-1} className="mt-[18px] text-[30px] font-medium tracking-[-0.035em] text-white focus:outline-none">
          {greet ? `You\u2019re in, ${greet}.` : "You\u2019re on the list."}
        </h2>
        <p className="mt-2.5 leading-relaxed text-mute">
          {mode === "preview" ? (
            <>Preview only: nothing was sent or saved.</>
          ) : (
            <>
              Welcome email sent to <b className="break-all font-medium text-white">{joined}</b>. Not there? Check Promotions or Spam.
            </>
          )}
        </p>
        <ol className="mt-[22px] grid gap-3.5 border-t border-[#1f1f1f] pt-5 text-[15px] leading-normal text-mute">
          <li className="grid grid-cols-[22px_1fr] gap-3">
            <span aria-hidden="true" className="mt-px flex size-[22px] items-center justify-center rounded-full bg-green text-xs text-black">
              ✓
            </span>
            <span>
              <strong className="font-medium text-white">Joined the waitlist</strong>, today
            </span>
          </li>
          {(chosen === "yes"
            ? [
                ["TestFlight beta", "we\u2019ll email your invitation"],
                ["App Store launch", "one last email"]
              ]
            : [["App Store launch", "we\u2019ll email you once"]]
          ).map(([t, d], i) => (
            <li key={t} className="grid grid-cols-[22px_1fr] gap-3">
              <span aria-hidden="true" className="mt-px flex size-[22px] items-center justify-center rounded-full border border-line-strong text-xs text-silver">
                {i + 2}
              </span>
              <span>
                <strong className="font-medium text-white">{t}</strong>, {d}
              </span>
            </li>
          ))}
        </ol>
        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
          <a href={APP_URL} className="btn btn-secondary h-14 w-full sm:w-auto">
            Try DayBoard on the web
          </a>
          <button
            type="button"
            onClick={() => {
              setView("idle");
              setGreet("");
              setResetKey((k) => k + 1);
              openedAt.current = Date.now();
            }}
            className="text-link text-[15px] text-mute"
          >
            Use a different email
          </button>
        </div>
      </div>
    );
  }

  const invalid = view === "error";
  const sending = view === "sending";
  const bad = (f: Field) => invalid && errField === f;
  const field =
    "block w-full scroll-mt-32 rounded-2xl border bg-[#0c0c0c] px-[18px] text-[17px] text-white transition-[border-color,box-shadow] placeholder:text-[#5f5f64] focus:border-silver focus:shadow-[0_0_0_4px_rgba(192,192,192,.16)] focus:outline-none read-only:opacity-70";
  const border = (f: Field) => (bad(f) ? "border-rose" : "border-[#2a2a2a]");

  return (
    <form onSubmit={submit} noValidate className="mt-9 grid max-w-[520px] gap-5">
      <div>
        <label htmlFor={ids.email} className="mb-2.5 flex items-baseline justify-between text-[15px] font-medium text-snow">
          Email
          <span className="text-[13px] font-normal text-mute-2">Required</span>
        </label>
        <input
          ref={emailRef}
          id={ids.email}
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          autoCapitalize="none"
          spellCheck={false}
          required
          aria-required="true"
          maxLength={254}
          placeholder="you@school.edu"
          readOnly={sending}
          aria-invalid={bad("email")}
          aria-describedby={bad("email") ? ids.err : undefined}
          onInput={clearError}
          className={`${field} h-[60px] ${border("email")}`}
        />
      </div>

      <fieldset aria-describedby={bad("beta") ? ids.err : undefined}>
        <legend className="mb-2.5 flex w-full items-baseline justify-between text-[15px] font-medium text-snow">
          Do you want to test the beta?
          <span className="text-[13px] font-normal text-mute-2">Required</span>
        </legend>
        <div className="grid gap-3">
          {(
            [
              ["yes", "Yes, invite me to test it", "Get a TestFlight invite before launch."],
              ["no", "No, just tell me at launch", "One email when it\u2019s on the App Store."]
            ] as const
          ).map(([value, title, hint], i) => (
            <label
              key={value}
              className={`flex min-h-[76px] cursor-pointer items-start gap-3.5 rounded-2xl border bg-[#0c0c0c] p-4 transition-[border-color,background-color,box-shadow] has-[:checked]:border-white has-[:checked]:bg-[#151515] has-[:focus-visible]:shadow-[0_0_0_4px_rgba(192,192,192,.22)] ${
                bad("beta") ? "border-rose" : "border-[#2a2a2a] hover:border-[#4a4a4a]"
              }`}
            >
              <input
                ref={i === 0 ? betaRef : undefined}
                type="radio"
                name="beta"
                value={value}
                required
                aria-required="true"
                aria-invalid={bad("beta")}
                disabled={sending}
                onChange={clearError}
                className="peer sr-only scroll-mt-32"
              />
              <span
                aria-hidden="true"
                className="mt-0.5 flex size-[22px] shrink-0 items-center justify-center rounded-full border-2 border-[#5f5f64] peer-checked:border-white peer-checked:[&>span]:scale-100"
              >
                <span className="size-2.5 scale-0 rounded-full bg-white transition-transform" />
              </span>
              <span>
                <span className="block text-[16px] font-medium leading-snug text-white">{title}</span>
                <span className="mt-1 block text-[14px] leading-snug text-mute">{hint}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor={ids.name} className="mb-2.5 flex items-baseline justify-between text-[15px] font-medium text-snow">
          First name
          <span className="text-[13px] font-normal text-mute-2">Optional</span>
        </label>
        <input
          ref={nameRef}
          id={ids.name}
          name="name"
          type="text"
          autoComplete="given-name"
          autoCapitalize="words"
          maxLength={50}
          placeholder="So we can say hi"
          readOnly={sending}
          aria-invalid={bad("name")}
          aria-describedby={bad("name") ? ids.err : undefined}
          onInput={clearError}
          className={`${field} h-[60px] ${border("name")}`}
        />
      </div>

      <div>
        <label htmlFor={ids.reason} className="mb-2.5 flex items-baseline justify-between text-[15px] font-medium text-snow">
          Why are you joining?
          <span className="text-[13px] font-normal text-mute-2">Optional</span>
        </label>
        <textarea
          ref={reasonRef}
          id={ids.reason}
          name="reason"
          rows={3}
          maxLength={280}
          placeholder="e.g. keeping classes and deadlines in one place"
          readOnly={sending}
          aria-invalid={bad("reason")}
          aria-describedby={bad("reason") ? ids.err : undefined}
          onInput={clearError}
          className={`${field} min-h-[112px] resize-none py-4 leading-snug ${border("reason")}`}
        />
      </div>

      {/* Honeypot, hidden from people and screen readers. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Company
          <input name="company" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {mode === "live" && siteKey ? <Turnstile siteKey={siteKey} onToken={setToken} resetKey={resetKey} /> : null}

      <p id={ids.err} role="alert" className={`flex items-start gap-2 text-[15px] text-[#ff9db3] ${invalid ? "" : "hidden"}`}>
        {invalid && (
          <>
            <svg className="mt-0.5 shrink-0" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 8v5M12 16.5v.01" strokeLinecap="round" />
            </svg>
            {message}
          </>
        )}
      </p>

      <div>
        <button type="submit" disabled={sending} aria-disabled={sending} className="btn btn-primary h-[60px] w-full text-[17px]">
          {sending && (
            <svg className="spin" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="3" strokeLinecap="round" aria-hidden="true">
              <path d="M12 3a9 9 0 1 0 9 9" />
            </svg>
          )}
          {sending ? "Joining…" : "Join the waitlist"}
        </button>
        <p className="mt-3.5 text-center text-[14px] leading-relaxed text-mute-2">
          Only beta and launch emails. Unsubscribe anytime.{" "}
          <Link href="/privacy#waitlist" className="text-silver underline underline-offset-[3px]">
            Privacy
          </Link>
        </p>
      </div>
    </form>
  );
}
