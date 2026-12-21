import type { Metadata } from "next";
import Link from "next/link";
import { AndroidFrame } from "@/components/devices";
import { FeatureList, Section } from "@/components/prose-page";
import { PLAY_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "DayBoard for Android",
  description: "DayBoard is free on Google Play. Your classes, assignments, tasks, habits and schedule on your Android phone.",
  alternates: { canonical: "/android" }
};

const SHOTS = [
  { src: "/screens/and-dash-night.webp", alt: "Today: Up next Chemistry and today's plan" },
  { src: "/screens/and-calendar.webp", alt: "Calendar: the week with classes and events" },
  { src: "/screens/and-tasks.webp", alt: "Tasks: what's due, ranked by urgency" },
  { src: "/screens/and-school.webp", alt: "School: classes and upcoming assignments" }
];

export default function AndroidPage() {
  return (
    <>
      <section className="wrap grid items-end gap-12 pb-20 pt-16 md:pt-28 lg:grid-cols-[minmax(0,1fr)_auto]">
        <div>
          <p className="mb-4 inline-flex items-center gap-2 text-[15px] text-green">
            <span aria-hidden="true" className="size-[7px] rounded-full bg-green" />
            On Google Play
          </p>
          <h1 className="display max-w-[12ch] text-[clamp(3rem,2rem+5vw,6rem)] text-white">DayBoard for Android.</h1>
          <p className="lede mt-6 max-w-[52ch]">
            The full DayBoard on your phone: today&rsquo;s plan, classes, assignments, habits and focus, with reminders as notifications. Free, with no ads.
          </p>
          <div className="mt-8 flex flex-wrap gap-2.5">
            <a href={PLAY_URL} className="btn btn-primary">
              Get it on Google Play
            </a>
            <Link href="/features" className="btn btn-secondary">
              See all features
            </Link>
          </div>
          <p className="mt-4 text-sm text-mute-2">Google Play and the Google Play logo are trademarks of Google LLC.</p>
        </div>
      </section>

      <section aria-label="Screens from DayBoard for Android" className="wrap pb-28 md:pb-40">
        <ul className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-4 md:gap-8">
          {SHOTS.map((s) => (
            <li key={s.src}>
              <AndroidFrame src={s.src} alt={`DayBoard for Android. ${s.alt}`} sizes="(min-width: 768px) 260px, 45vw" className="mx-auto w-full max-w-[260px]" />
              <p className="mt-4 text-center text-sm text-mute">{s.alt.split(":")[0]}</p>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-center text-[13px] text-mute-2">Real screens, with sample data.</p>
      </section>

      <Section id="android-details" title="Good to know">
        <FeatureList
          items={[
            ["Same account everywhere", "Sign in and your plans sync with the web and, once it launches, iPhone."],
            ["Or no account", "Use it without signing in and your plans stay on your phone."],
            ["Reminders", "Turn on reminders and DayBoard notifies you before classes, exams and deadlines."],
            ["Delete any time", "Settings → Profile → Delete account removes your account and everything in it."]
          ]}
        />
      </Section>
    </>
  );
}
