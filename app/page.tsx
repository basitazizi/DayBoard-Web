import Link from "next/link";
import { AndroidFrame, IPhoneFrame, LaptopFrame, MonitorFrame } from "@/components/devices";
import { NextUpDemo } from "@/components/demos/next-up-demo";
import { SmartScanDemo } from "@/components/demos/smart-scan-demo";
import { CanvasDemo } from "@/components/demos/canvas-demo";
import { HabitsDemo } from "@/components/demos/habits-demo";
import { InsightsChart } from "@/components/demos/insights-chart";
import { PlatformRows } from "@/components/platform-rows";
import { APP_URL, COMPANY, DESCRIPTION, IOS_PREVIEW_NOTE, IOS_SCREENS, PLAY_URL, SITE_URL } from "@/lib/site";

export const metadata = { alternates: { canonical: "/" } };

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": `${SITE_URL}/#org`, name: COMPANY.name, url: COMPANY.url },
    {
      "@type": "SoftwareApplication",
      name: "DayBoard",
      description: DESCRIPTION,
      applicationCategory: "ProductivityApplication",
      operatingSystem: "Android, Web",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      publisher: { "@id": `${SITE_URL}/#org` },
      url: SITE_URL,
      downloadUrl: PLAY_URL
    }
  ]
};

const SCHOOL = [
  ["Classes", "Each with its colour, days, times and room. Enter scores to see your average."],
  ["Assignments and exams", "One list, ranked by what’s most urgent. Big ones split into steps."],
  ["Study sessions", "Add an exam and DayBoard sets aside study time in the free gaps before it."],
  ["Everything else", "Work shifts, the gym, errands. Your day is more than school, and so is DayBoard."]
] as const;

const PRIVACY = [
  ["Free, with no ads", "DayBoard doesn’t sell your information or track you across other apps."],
  ["No account needed", "Without one, your plans are stored on your device, not in our database."],
  ["Only you can read your records", "With an account, the database only lets each person read and change their own data."],
  ["Your Canvas link stays private", "It’s stored on the server and never shown again, and you can disconnect any time."],
  ["Scans stay on your iPhone", "Smart Scan reads photos on the device. Only the items you choose are saved."],
  ["Leave whenever you like", "Download a backup, or delete your account and everything in it from Settings."]
] as const;

export default function HomePage() {
  const iphone = IOS_SCREENS.today;
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* HERO */}
      <section aria-labelledby="hero-h" className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[44%] h-[760px] w-[1500px] -translate-x-[35%] bg-[radial-gradient(50%_50%_at_50%_40%,rgba(192,192,192,.16),rgba(192,192,192,.04)_55%,transparent_75%)]"
        />
        <div className="wrap relative pt-14 md:pt-24 lg:pt-[104px]">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
            <h1 id="hero-h" className="display text-[clamp(3.5rem,1.6rem+8.4vw,8rem)] text-white">
              Your day.
              <br />
              <span className="focus-in">In focus.</span>
            </h1>
            <div className="max-w-[400px] lg:pb-3.5">
              <p className="text-[17px] leading-[1.55] text-silver md:text-[19px]">{DESCRIPTION}</p>
              <div className="mt-7 grid gap-2.5 sm:flex">
                <a href="#get" className="btn btn-primary">
                  Get DayBoard
                </a>
                <Link href="/waitlist" className="btn btn-secondary">
                  Join iOS Waitlist
                </Link>
              </div>
              <p className="mt-4 text-center text-sm text-mute-2 sm:text-left">Free on Android and the web. Coming to iPhone.</p>
            </div>
          </div>

          {/* Device stage: real captures only. */}
          <div className="relative mx-auto mt-14 max-w-[1240px] pb-10 md:mt-[72px] md:pb-[7%]">
            <div className="relative pt-[26%] md:aspect-[1240/560] md:pt-0">
              <LaptopFrame
                priority
                src="/screens/desktop-night.webp"
                alt="DayBoard in a web browser: Good morning, Up next Chemistry in 25 minutes, today's plan and the morning brief"
                className="ml-auto w-[88%] md:absolute md:left-[18.5%] md:top-0 md:ml-0 md:w-[63%]"
              />
              <AndroidFrame
                src="/screens/and-dash-light.webp"
                alt="DayBoard for Android: Up next Chemistry and today's plan"
                sizes="(min-width: 768px) 236px, 40vw"
                className="absolute -bottom-3 left-0 w-[36%] max-w-[236px] md:bottom-auto md:left-[3.2%] md:top-[19.6%] md:w-[18.6%]"
              />
              {iphone && (
                <IPhoneFrame
                  src={iphone}
                  alt="DayBoard for iPhone, Today tab"
                  sizes="250px"
                  className="absolute right-0 top-[10%] hidden w-[19.5%] max-w-[250px] md:block md:left-[77.4%]"
                />
              )}
            </div>
          </div>
        </div>
      </section>

      {/* KNOW WHAT'S NEXT */}
      <section aria-labelledby="next-h" className="wrap pt-32 md:pt-40">
        <NextUpDemo />
      </section>

      {/* BUILT AROUND A STUDENT'S WEEK */}
      <section aria-labelledby="school-h" className="wrap grid items-center gap-14 pt-32 md:pt-44 lg:grid-cols-[auto_minmax(0,1fr)] lg:gap-24">
        <AndroidFrame
          src="/screens/and-school.webp"
          alt="DayBoard for Android, School page: Chemistry, Biology, Calculus II and English Lit with upcoming work"
          sizes="(min-width: 1024px) 248px, 60vw"
          className="mx-auto w-[62%] max-w-[248px] lg:ml-20"
        />
        <div>
          <h2 id="school-h" className="heading max-w-[620px] text-white">
            Built around a student&rsquo;s week.
          </h2>
          <dl className="mt-10 grid max-w-[720px] gap-x-12 gap-y-7 sm:grid-cols-2 md:mt-12">
            {SCHOOL.map(([t, d]) => (
              <div key={t} className="border-t border-line pt-4">
                <dt className="text-[17px] font-medium text-white">{t}</dt>
                <dd className="mt-2 leading-relaxed text-mute">{d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* SMART SCAN */}
      <section id="smart-scan" aria-labelledby="scan-h" className="wrap pt-32 md:pt-48">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
          <div className="max-w-[620px]">
            <p className="mb-3.5 text-[15px] text-violet-text">Smart Scan, coming with DayBoard for iPhone</p>
            <h2 id="scan-h" className="heading text-white">
              Photograph your timetable. Keep what&rsquo;s right.
            </h2>
          </div>
          <p className="max-w-[380px] leading-relaxed text-mute">
            The photo is read on your iPhone by Apple&rsquo;s Vision framework and isn&rsquo;t uploaded. Only the items you choose are added.
          </p>
        </div>
        <SmartScanDemo />
      </section>

      {/* CANVAS */}
      <section id="canvas" aria-labelledby="canvas-h" className="wrap pt-32 md:pt-48">
        <CanvasDemo />
      </section>

      {/* HABITS + INSIGHTS */}
      <section aria-label="Habits and insights" className="wrap grid gap-20 pt-32 md:pt-48 lg:grid-cols-2 lg:gap-24">
        <div>
          <h2 className="heading-sm text-white">
            Small things,
            <br />
            done most days.
          </h2>
          <p className="mb-7 mt-4 max-w-[440px] leading-relaxed text-mute">Habits with check-ins, streaks and a five-week history. Try it: these are sample habits.</p>
          <HabitsDemo />
        </div>
        <div>
          <h2 className="heading-sm text-white">
            What your week
            <br />
            is telling you.
          </h2>
          <p className="mb-7 mt-4 max-w-[440px] leading-relaxed text-mute">
            Insights show when you focus best and what&rsquo;s slipping, from your own week. Sample figures below.
          </p>
          <InsightsChart />
        </div>
      </section>

      {/* WALL DISPLAY */}
      <section aria-labelledby="wall-h" className="wrap pt-32 md:pt-48">
        <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-8">
          <h2 id="wall-h" className="heading max-w-[560px] text-white">
            A calm screen for your desk or wall.
          </h2>
          <p className="max-w-[400px] leading-relaxed text-mute">
            Open the wall display on a spare monitor or tablet. A big clock, what&rsquo;s up next and what&rsquo;s due soon, updating as your day moves.
          </p>
        </div>
        <MonitorFrame
          src="/screens/display.webp"
          alt="DayBoard wall display: 8:35 AM, up next Chemistry in 25 minutes, today's schedule and due soon"
          className="mx-auto w-full max-w-[1000px]"
        />
      </section>

      {/* IPHONE EXTRAS */}
      <section aria-labelledby="ios-h" className="wrap grid items-center gap-14 pt-32 md:pt-48 lg:grid-cols-[minmax(0,440px)_minmax(0,1fr)] lg:gap-[72px]">
        <div>
          <p className="mb-3.5 text-[15px] text-mute">DayBoard for iPhone, preparing for TestFlight</p>
          <h2 id="ios-h" className="heading text-white">
            Your next class, on your Lock Screen.
          </h2>
          <p className="mt-5 leading-relaxed text-mute md:text-[17px]">
            Built natively in Swift and SwiftUI. Home Screen and Lock Screen widgets, Live Activities that count down a class or a focus round, and Sign in
            with Apple.
          </p>
          <div className="mt-7 flex flex-wrap gap-2.5">
            <Link href="/waitlist" className="btn btn-primary">
              Join iOS Waitlist
            </Link>
            <Link href="/ios" className="btn btn-secondary">
              About the iPhone app
            </Link>
          </div>
        </div>
        {IOS_SCREENS.welcome && IOS_SCREENS.today ? (
          <figure>
            <div className="flex items-start justify-center gap-[6%] sm:gap-10">
              <IPhoneFrame
                src={IOS_SCREENS.welcome}
                alt="DayBoard for iPhone welcome screen: The shape of your day. Classes, tasks and habits, together."
                sizes="(min-width: 640px) 250px, 44vw"
                className="relative z-10 w-[44%] max-w-[250px]"
              />
              <IPhoneFrame
                src={IOS_SCREENS.today}
                alt="DayBoard for iPhone Today screen: week strip, habits and coming up"
                sizes="(min-width: 640px) 250px, 44vw"
                className="mt-12 w-[44%] max-w-[250px] sm:mt-16"
              />
            </div>
            <figcaption className="mt-8 text-center text-[13px] text-mute-2">{IOS_PREVIEW_NOTE}</figcaption>
          </figure>
        ) : (
          <ul className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2">
            {[
              ["Home Screen widgets", "Small, medium and large, showing what’s next and what’s due."],
              ["Lock Screen widgets", "Circular, rectangular and inline, for a glance without unlocking."],
              ["Live Activities", "A class or focus round counting down on the Lock Screen and in the Dynamic Island."],
              ["Sign in with Apple", "Or Google, or email. The same account as the web and Android."]
            ].map(([t, d]) => (
              <li key={t} className="bg-ink-1 p-6">
                <h3 className="font-medium text-white">{t}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-mute">{d}</p>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* PLATFORMS */}
      <section id="platforms" aria-labelledby="plat-h" className="wrap pt-32 md:pt-48">
        <h2 id="plat-h" className="heading mb-10 text-white md:mb-12">
          One DayBoard. Every screen.
        </h2>
        <PlatformRows />
        <p className="mt-4 text-sm text-mute-2">Sign in with the same account everywhere and your plans stay in sync.</p>
      </section>

      {/* PRIVACY */}
      <section aria-labelledby="priv-h" className="wrap grid gap-10 pt-32 md:pt-48 lg:grid-cols-[5fr_7fr] lg:gap-[72px]">
        <div>
          <h2 id="priv-h" className="heading text-white">
            Your plans are yours.
          </h2>
          <Link href="/privacy-security" className="text-link mt-6 inline-block font-medium">
            How DayBoard protects your data
          </Link>
        </div>
        <dl className="grid gap-x-10 gap-y-7 sm:grid-cols-2 md:gap-y-8">
          {PRIVACY.map(([t, d]) => (
            <div key={t}>
              <dt className="font-medium text-white">{t}</dt>
              <dd className="mt-1.5 text-[15px] leading-relaxed text-mute">{d}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* FINAL CTA */}
      <section id="get" aria-labelledby="cta-h" className="wrap pb-28 pt-36 md:pb-40 md:pt-56">
        <h2 id="cta-h" className="display text-[clamp(3.5rem,2rem+6vw,7rem)] text-white">
          Make every
          <br />
          day count.
        </h2>
        <div className="mt-10 grid gap-2.5 sm:flex sm:flex-wrap md:mt-11">
          <a href={APP_URL} className="btn btn-primary">
            Open DayBoard
          </a>
          <a href={PLAY_URL} className="btn btn-secondary">
            Get it on Google Play
          </a>
          <Link href="/waitlist" className="btn btn-secondary">
            Join iOS Waitlist
          </Link>
        </div>
      </section>
    </>
  );
}
