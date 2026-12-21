import type { Metadata } from "next";
import Link from "next/link";
import { ProsePage } from "@/components/prose-page";
import { APP_HOST, APP_URL, CONTACT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Support",
  description: "Help with DayBoard: getting started, Canvas import, syncing, backups and deleting your account.",
  alternates: { canonical: "/support" }
};

export default function SupportPage() {
  return (
    <ProsePage
      title="How can we help?"
      intro={
        <p>
          Quick answers are in the <Link href="/faq" className="text-link text-white">FAQ</Link>. If you&rsquo;re still stuck, email{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} className="text-link text-white">{CONTACT_EMAIL}</a>.
        </p>
      }
    >
      <h2>Getting started</h2>
      <ol>
        <li>Open <a href={APP_URL}>{APP_HOST}</a> or the Android app.</li>
        <li>Add your classes, or connect Canvas.</li>
        <li>Add anything else on your plate: tasks, events, exams, habits.</li>
        <li>Sign in if you want your plans on more than one device.</li>
      </ol>
      <h2>Connecting Canvas</h2>
      <ol>
        <li>In Canvas, open Calendar and choose Calendar Feed. Copy the link.</li>
        <li>In DayBoard, go to Settings → Import from Canvas and paste it.</li>
        <li>Check the preview and import. DayBoard checks for changes about once a day.</li>
      </ol>
      <p>Treat that link like a password. To stop importing, go to Settings → Import from Canvas → Disconnect.</p>
      <h2>Plans not syncing</h2>
      <ul>
        <li>Make sure you&rsquo;re signed in to the same account on each device.</li>
        <li>Plans made without an account stay on that device and don&rsquo;t sync.</li>
        <li>Check that you&rsquo;re online, then reopen DayBoard.</li>
      </ul>
      <h2>Backups</h2>
      <p>On the web or Android, go to Settings → General → Backup to download a copy of all your data.</p>
      <h2>Deleting your account</h2>
      <p>
        Settings → Profile → Delete account. It&rsquo;s permanent and immediate. <Link href="/data-deletion">More about deleting your data</Link>.
      </p>
      <h2>The iPhone app</h2>
      <p>
        It&rsquo;s preparing for TestFlight. <Link href="/ios-waitlist">Join the waitlist</Link> to hear when you can try it.
      </p>
    </ProsePage>
  );
}
