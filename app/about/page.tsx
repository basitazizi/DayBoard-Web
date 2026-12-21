import type { Metadata } from "next";
import Link from "next/link";
import { ProsePage } from "@/components/prose-page";
import { COMPANY } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "DayBoard is a planner for students, made by Arvylin.",
  alternates: { canonical: "/about" }
};

export default function AboutPage() {
  return (
    <ProsePage title="A planner that starts with what’s next.">
      <p>
        DayBoard is a planner for students. Classes, assignments, exams, tasks, habits and the rest of your day sit in one place, and the first thing you
        see is what comes next.
      </p>
      <p>
        It&rsquo;s made by{" "}
        <a href={COMPANY.url}>{COMPANY.name}</a>. DayBoard is free, has no ads, and works without an account.
      </p>
      <h2>What we care about</h2>
      <ul>
        <li>
          <strong>Calm over clever.</strong> One clear answer to &ldquo;what now?&rdquo; beats a wall of features.
        </li>
        <li>
          <strong>Your plans are yours.</strong> We don&rsquo;t sell your information, show ads or track you across other apps.
        </li>
        <li>
          <strong>Honest about what exists.</strong> If a feature is only on one platform, or not out yet, we say so.
        </li>
      </ul>
      <h2>Where DayBoard is</h2>
      <p>
        On <Link href="/android">Google Play</Link>, on the <Link href="/web-app">web</Link>, and soon on <Link href="/ios">iPhone</Link>.
      </p>
      <p>
        DayBoard isn&rsquo;t affiliated with, endorsed by or sponsored by Apple, Google, Instructure (the maker of Canvas) or any school.
      </p>
    </ProsePage>
  );
}
