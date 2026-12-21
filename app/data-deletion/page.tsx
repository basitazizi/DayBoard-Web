import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/legal";
import { APP_URL, CONTACT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Delete your data",
  description: "How to delete your DayBoard account and everything in it, or your iOS waitlist entry.",
  alternates: { canonical: "/data-deletion" }
};

export default function DataDeletionPage() {
  return (
    <LegalPage title="Delete your data" intro={<p>You can delete your DayBoard account, and everything in it, at any time, on any platform.</p>}>
      <h2>Delete it yourself</h2>
      <ol>
        <li>Open DayBoard on the web, Android or iPhone and sign in.</li>
        <li>Go to <strong>Settings → Profile</strong>.</li>
        <li>Tap <strong>Delete account</strong> and confirm.</li>
      </ol>
      <p>Your account is deleted straight away. Before you do, you can download a copy from Settings → General → Backup on the web or Android.</p>

      <h2>Can&rsquo;t sign in? Ask us</h2>
      <p>
        Email <a href={`mailto:${CONTACT_EMAIL}?subject=Delete%20my%20DayBoard%20account`}>{CONTACT_EMAIL}</a> from the address you signed up with, with
        the subject &ldquo;Delete my DayBoard account&rdquo;. We will delete it within 30 days and reply to confirm.
      </p>

      <h2>What is deleted</h2>
      <ul>
        <li>Your account: email address, password and display name.</li>
        <li>Everything you added: tasks, events, classes, assignments, exams, grades, habits, notes and focus sessions.</li>
        <li>Your settings and profile, including your avatar photo, and any Canvas link you connected.</li>
      </ul>

      <h2>Without an account</h2>
      <p>Your data lives only on your device. Clear it by uninstalling the app or clearing the site&rsquo;s data in your browser.</p>

      <h2>Your iOS waitlist entry</h2>
      <p>
        Every waitlist email has an unsubscribe link, which stops all waitlist emails straight away. To have your entry deleted entirely, email us from
        the address you used and we will delete it.
      </p>

      <p>
        The Google Play listing links to the app&rsquo;s own page at <a href={`${APP_URL}/delete-account`}>dayboard.dev/delete-account</a>, which says the
        same. See also the <Link href="/privacy">Privacy Policy</Link>.
      </p>
    </LegalPage>
  );
}
