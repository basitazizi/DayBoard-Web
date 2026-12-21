import type { Metadata } from "next";
import Link from "next/link";
import { FeatureList, Section } from "@/components/prose-page";
import { PageHeader } from "@/components/page-header";

export const metadata: Metadata = {
  title: "Features",
  description: "Everything DayBoard does: today's plan, classes and exams, study sessions, Canvas import, habits, insights, focus, the wall display and more.",
  alternates: { canonical: "/features" }
};

const DAY = [
  ["Up next", "What’s coming, with a countdown, at the top of your day. It switches to Happening now when it starts."],
  ["One timeline", "Classes, study sessions, events, tasks and deadlines for today, in order."],
  ["Calendar", "Your week and month, with everything you’ve planned and everything that’s due."],
  ["Tasks", "Quick to add, with due dates and priorities. Bigger ones can be split into steps."],
  ["Notes", "Somewhere to keep what doesn’t belong on a calendar."],
  ["Search", "Find any class, task, event or note."]
] as const;

const SCHOOL = [
  ["Classes", "Colour, days, times and room for each. Enter scores to see your average."],
  ["Assignments and exams", "One list, ranked by what’s most urgent."],
  ["Study sessions", "Add an exam and DayBoard plans study time in the free gaps before it."],
  ["Canvas import", "Paste your Canvas calendar feed link and assignments and exams come in, refreshed daily."]
] as const;

const HABITS = [
  ["Habits", "Check-ins, streaks and a five-week history."],
  ["Focus", "A focus timer that logs your sessions."],
  ["Insights", "When you focus best and what’s slipping, from your own week."]
] as const;

const ROWS = [
  ["Today, calendar, tasks, school, habits, focus, insights, notes", "Web, Android and iPhone"],
  ["Canvas import", "Web, Android and iPhone"],
  ["Assistant (when signed in)", "Web, Android and iPhone"],
  ["Reminders as notifications", "Android and iPhone"],
  ["Wall display", "Web"],
  ["Download a backup", "Web and Android"],
  ["Home Screen and Lock Screen widgets", "iPhone"],
  ["Live Activities and the Dynamic Island", "iPhone"],
  ["Smart Scan", "iPhone"],
  ["Sign in with Apple", "iPhone"]
] as const;

export default function FeaturesPage() {
  return (
    <>
      <PageHeader title="Everything in one place.">
        <p>DayBoard is a planner for students. Here&rsquo;s what it does, and where.</p>
      </PageHeader>

      <Section id="day" title="Your day">
        <FeatureList items={DAY} />
      </Section>

      <Section id="school" title="School">
        <FeatureList items={SCHOOL} />
      </Section>

      <Section id="habits" title="Habits, focus and insights">
        <FeatureList items={HABITS} />
      </Section>

      <Section
        id="assistant"
        title="An assistant that knows your week"
        intro="When you’re signed in, you can ask DayBoard what’s due, when you’re free, or to add something for you. Simple questions and typed adds are handled on your device; open questions are answered by Anthropic’s Claude using a summary of your schedule."
      >
        <p className="max-w-[60ch] text-[15px] leading-relaxed text-mute-2">
          Answers can be wrong. Check anything important. See the{" "}
          <Link href="/privacy" className="text-link text-white">
            Privacy Policy
          </Link>{" "}
          for what is sent.
        </p>
      </Section>

      <Section id="where" title="What’s on each platform">
        <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Features by platform">
          <table className="w-full min-w-[480px] border-collapse text-left">
            <caption className="sr-only">DayBoard features by platform</caption>
            <thead>
              <tr className="border-b border-line-strong text-sm text-mute-2">
                <th scope="col" className="py-3 pr-6 font-normal">Feature</th>
                <th scope="col" className="py-3 font-normal">Where</th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map(([f, w]) => (
                <tr key={f} className="border-b border-line">
                  <th scope="row" className="py-4 pr-6 font-medium text-white">{f}</th>
                  <td className="py-4 text-mute">{w}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-5 text-sm text-mute-2">The iPhone app is preparing for TestFlight and isn&rsquo;t on the App Store yet.</p>
      </Section>
    </>
  );
}
