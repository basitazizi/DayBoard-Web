import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { IPhoneFrame } from "@/components/devices";
import { WaitlistForm } from "@/components/waitlist/waitlist-form";
import { APP_URL, IOS_PREVIEW_NOTE, IOS_SCREENS, PLAY_URL } from "@/lib/site";
import { isWaitlistOpen, turnstileSiteKey } from "@/lib/waitlist/config";

export const metadata: Metadata = {
  title: "Join the iOS waitlist",
  description:
    "DayBoard for iPhone is preparing for TestFlight. Leave your email and we’ll write when the beta opens, and again when it’s on the App Store.",
  alternates: { canonical: "/waitlist" }
};

// Reads server settings at request time, so turning the waitlist on or off needs no rebuild.
export const dynamic = "force-dynamic";

const FEATURES = [
  {
    key: "homeWidgets" as const,
    title: "Widgets",
    body: "What’s next, on your Home Screen and Lock Screen.",
    alt: "DayBoard widgets on the iPhone Home Screen"
  },
  {
    key: "lockScreen" as const,
    title: "Live Activities",
    body: "Your current class or focus session in the Dynamic Island. Mark it done from the Lock Screen.",
    alt: "A DayBoard Live Activity on the iPhone Lock Screen"
  },
  {
    key: "smartScan" as const,
    title: "Smart Scan",
    body: "Snap a timetable. It’s read on your iPhone and you pick what to add.",
    alt: "DayBoard Smart Scan reading a timetable on iPhone"
  }
];

const STEPS = [
  { when: "Now", title: "You join", body: "A quick welcome email." },
  { when: "Next", title: "TestFlight beta", body: "Your invite to try it early." },
  { when: "Later", title: "App Store", body: "One note at launch." }
];

export default function WaitlistPage() {
  const open = isWaitlistOpen();
  // Preview mode never sends anything: for local review, and for the test suite.
  const preview = !open && (process.env.NODE_ENV !== "production" || process.env.WAITLIST_PREVIEW === "true");
  const today = IOS_SCREENS.today;

  return (
    <>
      <div className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-56 top-20 size-[900px] bg-[radial-gradient(50%_50%_at_50%_50%,rgba(192,192,192,.12),transparent_70%)]"
        />
        <div className="wrap relative grid items-start gap-14 pb-12 pt-14 md:pb-24 md:pt-24 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-24 lg:pt-[104px]">
          <div className="fade-in">
            <p className="mb-4 flex items-center gap-2.5 text-[15px] text-silver">
              <span aria-hidden="true" className="size-[7px] rounded-full bg-amber shadow-[0_0_0_4px_rgba(240,177,70,.14)]" />
              DayBoard for iPhone · preparing for TestFlight
            </p>
            <h1 className="display text-[clamp(3.25rem,2rem+5vw,5.5rem)] text-white">
              Be first on
              <br />
              iPhone.
            </h1>
            <p className="lede mt-5 max-w-[460px]">Get an invite when the TestFlight beta opens, and a note at launch. No account needed.</p>

            {open ? (
              <WaitlistForm mode="live" siteKey={turnstileSiteKey()} />
            ) : preview ? (
              <>
                <p role="note" className="mt-8 max-w-[520px] rounded-2xl border border-dashed border-line-strong px-4 py-3 text-sm text-silver">
                  Preview on this computer only. The waitlist isn&rsquo;t connected, so nothing you enter is sent anywhere.
                </p>
                <WaitlistForm mode="preview" />
              </>
            ) : (
              <div className="mt-10 max-w-[520px] rounded-[20px] border border-line bg-[#0b0b0b] p-7">
                <h2 className="text-[22px] font-medium tracking-[-0.02em] text-white">Sign-ups are paused.</h2>
                <p className="mt-2.5 leading-relaxed text-mute">
                  The waitlist isn&rsquo;t taking emails right now. Until it opens again, you can use DayBoard in Safari on your iPhone.
                </p>
                <a href={APP_URL} className="btn btn-secondary mt-5">
                  Open DayBoard
                </a>
              </div>
            )}

          </div>

          <div className="lg:pt-2.5">
            {today ? (
              <figure className="mx-auto w-[64%] max-w-[318px] lg:ml-auto lg:mr-0 lg:w-full lg:max-w-[340px]">
                <IPhoneFrame src={today} alt="DayBoard for iPhone Today screen: week strip, habits and coming up" priority sizes="(min-width: 1024px) 340px, 64vw" />
                <figcaption className="mt-6 text-center text-[13px] text-mute-2">{IOS_PREVIEW_NOTE}</figcaption>
              </figure>
            ) : (
              <dl className="hidden gap-6 border-t border-line pt-6 lg:mt-24 lg:grid">
                {[
                  ["Native", "Built in SwiftUI for iPhone."],
                  ["Private", "Smart Scan reads photos on your iPhone."],
                  ["Works today", "Already on the web and Android."]
                ].map(([t, d]) => (
                  <div key={t}>
                    <dt className="font-medium text-white">{t}</dt>
                    <dd className="mt-1.5 text-[15px] leading-relaxed text-mute">{d}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </div>
      </div>

      <section aria-labelledby="made-for-iphone" className="border-t border-[#1a1a1a] py-16 md:py-[88px]">
        <div className="wrap">
          <h2 id="made-for-iphone" className="display text-[clamp(2rem,1.4rem+2.4vw,3rem)] text-white">
            Made for iPhone.
          </h2>
          <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-7">
            {FEATURES.map((f) => {
              const shot = IOS_SCREENS[f.key];
              return (
                <div key={f.key} className={shot ? "" : "border-t border-line pt-6"}>
                  {shot && (
                    <div className="overflow-hidden rounded-3xl border border-[#1f1f1f] bg-app-bg">
                      <Image src={shot} alt={f.alt} width={1206} height={2622} sizes="(min-width: 768px) 33vw, 100vw" className="h-auto w-full" />
                    </div>
                  )}
                  <h3 className={`${shot ? "mt-5" : ""} text-[19px] font-medium tracking-[-0.02em] text-white`}>{f.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-mute">{f.body}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section aria-labelledby="what-next" className="border-t border-[#1a1a1a] py-16 md:py-[88px]">
        <div className="wrap">
          <h2 id="what-next" className="display text-[clamp(2rem,1.4rem+2.4vw,3rem)] text-white">
            What happens next.
          </h2>
          <ol className="mt-11 grid max-w-[860px] md:grid-cols-3">
            {STEPS.map((s, i) => (
              <li key={s.title} className={`border-t py-[22px] md:pr-6 md:pb-0 ${i === 0 ? "border-white" : "border-line-strong"}`}>
                <span className="text-[13px] uppercase tracking-[0.04em] text-mute-2">{s.when}</span>
                <h3 className="mt-2.5 text-lg font-medium text-white">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-mute">{s.body}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 max-w-[560px] text-[15px] leading-relaxed text-mute">
            Can&rsquo;t wait? Use DayBoard now at{" "}
            <a href={APP_URL} className="text-link text-white">
              dayboard.dev
            </a>
            , and on Android from{" "}
            <a href={PLAY_URL} className="text-link text-white">
              Google Play
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}
