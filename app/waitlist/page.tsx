import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { IPhoneFrame } from "@/components/devices";
import { WaitlistForm } from "@/components/waitlist/waitlist-form";
import { APP_URL, IOS_SCREENS, PLAY_URL } from "@/lib/site";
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
    body: "What’s next, on your Home Screen and Lock Screen, in small, medium and large sizes.",
    alt: "DayBoard widgets on the iPhone Home Screen"
  },
  {
    key: "lockScreen" as const,
    title: "Live Activities",
    body: "A running focus session, or the class happening now, stays on the Lock Screen and in the Dynamic Island. Mark it done or skip it without opening the app.",
    alt: "A DayBoard Live Activity on the iPhone Lock Screen"
  },
  {
    key: "smartScan" as const,
    title: "Smart Scan",
    body: "Photograph a timetable or a list of deadlines. It’s read on your iPhone, and you choose what to add.",
    alt: "DayBoard Smart Scan reading a timetable on iPhone"
  }
];

const STEPS = [
  { when: "Now", title: "You join", body: "One welcome email, right away, so you know it worked." },
  { when: "Next", title: "TestFlight beta", body: "We email you an invitation to try the beta through Apple’s TestFlight app." },
  { when: "Later", title: "App Store", body: "One email when DayBoard for iPhone is on the App Store." }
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
        <div className="wrap relative grid items-start gap-14 pb-24 pt-14 md:pt-24 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-24 lg:pt-[104px]">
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
            <p className="lede mt-6 max-w-[520px]">
              The native iPhone app is nearly ready to test. Leave your email and we&rsquo;ll write when the TestFlight beta opens, and again when DayBoard
              is on the App Store. No account needed.
            </p>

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

            <ul className="mt-11 grid max-w-[520px] gap-2.5 text-sm leading-relaxed text-mute-2">
              {[
                <>We store your email address and the date you joined. Nothing else.</>,
                <>
                  Unsubscribe from any email in one click, or ask us to{" "}
                  <Link href="/data-deletion" className="underline underline-offset-[3px]">
                    delete your entry
                  </Link>
                  .
                </>,
                <>No dates are promised. We&rsquo;ll write when there&rsquo;s something to try.</>
              ].map((item, i) => (
                <li key={i} className="relative pl-[18px] before:absolute before:left-0 before:top-[10px] before:h-px before:w-1.5 before:bg-[#5a5a5e]">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:pt-2.5">
            {today ? (
              <IPhoneFrame
                src={today}
                alt="DayBoard for iPhone, Today tab"
                priority
                sizes="(min-width: 1024px) 400px, 64vw"
                className="mx-auto w-[64%] max-w-[318px] lg:ml-auto lg:mr-0 lg:w-full"
              />
            ) : (
              <dl className="grid gap-6 border-t border-line pt-6 lg:mt-24">
                {[
                  ["Native", "Swift and SwiftUI, made for iPhone. Not a wrapper around the website."],
                  ["Private by design", "Smart Scan reads photos on your iPhone. Reminders are scheduled on the device."],
                  ["Works today", "DayBoard already runs in Safari on iPhone and on Android, so there’s nothing to lose by starting now."]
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
          <p className="lede mt-4 max-w-[560px]">
            The iPhone app is built in SwiftUI, with the parts of iOS that keep your day in view.
          </p>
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
            Can&rsquo;t wait? DayBoard works today in Safari at{" "}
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
