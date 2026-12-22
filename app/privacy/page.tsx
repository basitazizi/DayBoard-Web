import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/legal";
import { ThirdPartyLinks } from "@/components/third-party-links";
import { APP_URL, COMPANY, CONTACT_EMAIL, PRIVACY_UPDATED } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "What DayBoard keeps, why, the services involved, and the choices you have.",
  alternates: { canonical: "/privacy" }
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated={PRIVACY_UPDATED}
      intro={
        <p>
          DayBoard is a planner for students, made by {COMPANY.name}, the name of its independent developer ({COMPANY.name} is not a registered company). It applies to the DayBoard website, the DayBoard Android app and the DayBoard iPhone app. The web app&rsquo;s own policy is also at{" "}
          <a href={`${APP_URL}/privacy`} className="text-link text-white">dayboard.dev/privacy</a>.
        </p>
      }
    >
      <h2>What DayBoard keeps</h2>
      <ul>
        <li>
          <strong>Your account:</strong> your email address, password (stored only in scrambled form by our sign-in provider) and display name. If you sign
          in with Google, we receive your name and email address from Google, and never your password. If you sign in with Apple, we receive your name,
          if you choose to share it, and either your email address or a private relay address that Apple creates for you. DayBoard never sees your Apple
          Account password.
        </li>
        <li>
          <strong>What you add:</strong> tasks, calendar events, classes, assignments, exams, grades, habits, notes and focus sessions.
        </li>
        <li>
          <strong>Your settings and profile:</strong> theme, layout, headline, pronouns, motto, birthday (month and day only) and avatar, including a photo if
          you choose one.
        </li>
      </ul>
      <p>If you use DayBoard without an account, all of this stays on your device and is never sent to us.</p>

      <h2>How it is used</h2>
      <p>
        Only to run DayBoard for you: to show your plans, sync them between your devices, plan study sessions and answer your questions. We do not sell
        your information, show ads, or use it to track you across other apps or websites. DayBoard has no subscription; if optional paid features are
        added later, this policy will be updated before then.
      </p>

      <h2>Services that help run DayBoard</h2>
      <p>
        We don&rsquo;t sell or share your information with anyone for their own use, and have no data-sharing or data-selling agreements. Your data is
        kept on your device or, if you have an account, in DayBoard&rsquo;s Supabase database. These services help run DayBoard, and each has its own
        terms and privacy policy:
      </p>
      <ThirdPartyLinks />
      <p>
        In the web and Android apps, when you are signed in and ask the assistant an open question or add something from a photo, your message, the
        photo and a summary of your schedule are sent to Anthropic to produce an answer. Simple questions and typed adds are handled on your device. When you use voice input on
        the web, your browser&rsquo;s own speech recognition turns speech into text; depending on your browser, the audio may be processed by its maker.
        DayBoard never records or stores audio.
      </p>
      <p>
        Cloudflare checks that a person, not a bot, is signing in, signing up or resetting a password with an email address. It receives technical
        information about your device and connection to do this.
      </p>
      <p>The iOS waitlist is kept by Resend, which also sends its emails. See &ldquo;The iOS waitlist&rdquo; below.</p>

      <h2 id="iphone">On your iPhone</h2>
      <ul>
        <li>
          <strong>Smart Scan</strong> reads schedules from your camera or photos, and text you type or paste, entirely on your iPhone. Your photos and the
          text in them are never sent to us or anyone else. Only the items you choose to add are saved.
        </li>
        <li>
          <strong>Widgets, Live Activities and reminders</strong> use a copy of your upcoming plans kept on your iPhone. Reminders are scheduled on your
          iPhone; no push notification service is used.
        </li>
        <li>
          <strong>Your iPhone&rsquo;s calendars.</strong> If you choose to connect them, DayBoard shows events from the calendars on your iPhone beside
          your plans. It only reads them and never changes them. The events stay on your iPhone: they are not sent to us or anyone else, and
          disconnecting removes them from DayBoard. They appear in widgets and Live Activities only if you turn that on.
        </li>
        <li>
          <strong>The assistant</strong> works entirely on your iPhone. Your questions and its answers are never sent anywhere.
        </li>
      </ul>

      <h2>Importing from Canvas</h2>
      <p>
        If you connect Canvas, you paste your Canvas calendar feed link into DayBoard. DayBoard reads it to import assignment and exam titles, due dates and
        times, the class name, a link back to Canvas and, if you leave it on, a short note from each description. No grades, rubrics, submissions or files.
      </p>
      <p>
        The link works like a password, so it is stored securely: with an account it is kept on our server and never shown again; without one it stays on
        your device. You can disconnect it at any time from Settings → Import from Canvas → Disconnect.
      </p>

      <h2>Notifications</h2>
      <p>
        Reminders are created on your device from your own schedule, after you allow notifications. For the iPhone, see{" "}
        <a href="#iphone">On your iPhone</a>.
      </p>

      <h2 id="waitlist">The iOS waitlist</h2>
      <p>
        If you join the waitlist at getdayboard.app, we keep your email address, the date you joined and whether you want to test the beta, plus your first name and your reason for joining if you choose to give them. No account is
        created. We use your name only to greet you, and your reason only to understand what people want from the iPhone app. We use your
        email only to write to you about the DayBoard iPhone app: a welcome email when you join, an invitation when the TestFlight beta opens if you asked to test it, and a note when
        DayBoard is on the App Store. We don&rsquo;t sell it or share it with anyone else.
      </p>
      <p>
        The list is stored with Resend, the email service that sends these emails, and is separate from DayBoard accounts. To stop abuse, the sign-up
        form briefly counts attempts from each network address in the server&rsquo;s memory; the address is not stored with your entry.
      </p>
      <p>
        Every email has an unsubscribe link. After you unsubscribe, we keep only a record that the address unsubscribed, so it isn&rsquo;t emailed
        again. To have your entry deleted entirely, see <Link href="/data-deletion">Data deletion</Link>.
      </p>

      <h2>This website</h2>
      <p>
        This website has no analytics, no advertising and no tracking. It sets no cookies of its own. See <Link href="/cookies">Cookies</Link>.
      </p>

      <h2>Your choices</h2>
      <ul>
        <li>Change or remove anything you have added, at any time.</li>
        <li>On the web and Android, download a copy of all your data from Settings → General → Backup.</li>
        <li>
          On the web and Android, delete your account and everything in it from Settings → Profile → Delete account. Deletion is permanent and happens
          straight away.
        </li>
        <li>
          In the iPhone app, go to More → Settings → Profile → Delete account. This permanently deletes your account and everything in it. If you use
          Sign in with Apple, DayBoard&rsquo;s access to your Apple Account is removed too.{" "}
          <Link href="/data-deletion">More about deleting your data</Link>.
        </li>
      </ul>

      <h2>Keeping it safe</h2>
      <p>
        Information is sent over encrypted connections. Each signed-in person can only read and change their own records. No system is perfectly secure,
        but we work to protect what you trust us with. <Link href="/privacy-security">How DayBoard protects your data</Link>.
      </p>

      <h2>Children</h2>
      <p>DayBoard is meant for students aged 13 and over. If you believe a child under 13 has created an account, contact us and we will delete it.</p>

      <h2>Changes and contact</h2>
      <p>If this policy changes, the date at the top will change too. Questions or requests:</p>
      <p>
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
      </p>
    </LegalPage>
  );
}
