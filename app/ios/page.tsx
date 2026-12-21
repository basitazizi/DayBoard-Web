import type { Metadata } from "next";
import Link from "next/link";
import { IPhoneFrame } from "@/components/devices";
import { FeatureList, Section } from "@/components/prose-page";
import { IOS_PREVIEW_NOTE, IOS_SCREENS, IOS_STATUS } from "@/lib/site";

export const metadata: Metadata = {
  title: "DayBoard for iPhone",
  description: "A native iPhone app with widgets, Live Activities and Smart Scan. Preparing for TestFlight. Join the waitlist.",
  alternates: { canonical: "/ios" }
};

const FEATURES = [
  ["Built for iPhone", "Written in Swift and SwiftUI, not a web page in a wrapper."],
  ["Home Screen widgets", "Small, medium and large, showing what’s next and what’s due."],
  ["Lock Screen widgets", "Circular, rectangular and inline."],
  ["Live Activities", "Your focus round, the class happening now, or what starts within the hour, on the Lock Screen and in the Dynamic Island. Mark it done or skip it from there."],
  ["Smart Scan", "Photograph a printed timetable or syllabus. It’s read on your iPhone with Apple’s Vision framework, and you choose what to add."],
  ["Sign in your way", "Sign in with Apple, Google or email, or use it without an account."]
] as const;

export default function IosPage() {
  const shots = [
    { src: IOS_SCREENS.welcome, alt: "DayBoard for iPhone welcome screen: The shape of your day" },
    { src: IOS_SCREENS.today, alt: "DayBoard for iPhone Today screen: week strip, habits and coming up" }
  ].filter((s): s is { src: string; alt: string } => Boolean(s.src));
  return (
    <>
      <section className="wrap pb-20 pt-16 md:pt-28">
        <p className="mb-4 text-[15px] text-silver">{IOS_STATUS}</p>
        <h1 className="display max-w-[13ch] text-[clamp(3rem,2rem+5vw,6rem)] text-white">DayBoard for iPhone.</h1>
        <p className="lede mt-6 max-w-[56ch]">
          A native app made for iPhone, nearly ready to test. It isn&rsquo;t on the App Store yet. Join the waitlist and we&rsquo;ll email you when the
          TestFlight beta opens.
        </p>
        <div className="mt-8 flex flex-wrap gap-2.5">
          <Link href="/waitlist" className="btn btn-primary">
            Join iOS Waitlist
          </Link>
          <a href="https://dayboard.dev" className="btn btn-secondary">
            Use DayBoard on the web now
          </a>
        </div>
      </section>

      {shots.length > 0 && (
        <section aria-label="Screens from DayBoard for iPhone" className="wrap pb-28">
          <ul className="mx-auto grid max-w-[640px] grid-cols-2 gap-[6%] sm:gap-12">
            {shots.map((s, i) => (
              <li key={s.src} className={i === 0 ? "relative z-10" : undefined}>
                <IPhoneFrame src={s.src} alt={s.alt} sizes="(min-width: 640px) 280px, 44vw" className="mx-auto w-full max-w-[280px]" />
              </li>
            ))}
          </ul>
          <p className="mt-8 text-center text-[13px] text-mute-2">{IOS_PREVIEW_NOTE}</p>
        </section>
      )}

      <Section id="ios-features" title="What’s in it">
        <FeatureList items={FEATURES} />
      </Section>

      <Section id="smart-scan-privacy" title="How Smart Scan treats your photo">
        <ul className="prose-legal">
          <li>The photo is read on your iPhone. It isn&rsquo;t uploaded to DayBoard or anyone else.</li>
          <li>You see everything it found and tick what to keep. Nothing is added until you tap Add.</li>
          <li>Only the items you add are saved, the same way as anything you type in.</li>
          <li>Names you teach it for your classes stay on your iPhone.</li>
        </ul>
        <Link href="/#smart-scan" className="text-link mt-4 inline-block text-white">
          Try the Smart Scan demo
        </Link>
      </Section>
    </>
  );
}
