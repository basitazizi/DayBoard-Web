import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/legal";

export const metadata: Metadata = {
  title: "Cookies",
  description: "This website sets no cookies of its own and uses no analytics. What the DayBoard app stores in your browser.",
  alternates: { canonical: "/cookies" }
};

export default function CookiesPage() {
  return (
    <LegalPage title="Cookies" intro={<p>Short version: this website sets no cookies of its own, and has no analytics or advertising.</p>}>
      <h2>This website</h2>
      <p>No cookies, no analytics, no tracking pixels, no advertising. The demos run in your browser and store nothing.</p>
      <p>
        The iOS waitlist form sets no cookies. If we switch on Cloudflare Turnstile there to tell people from bots, Cloudflare may process technical
        information from your browser to do this. See Cloudflare&rsquo;s own privacy policy for details.
      </p>

      <h2>The DayBoard app</h2>
      <p>The web app at dayboard.dev, and the Android app, store a few things in your browser so they work:</p>
      <ul>
        <li><strong>Your sign-in session</strong>, so you stay signed in.</li>
        <li><strong>Your preferences</strong>, such as theme and layout.</li>
        <li><strong>Your plans, if you don&rsquo;t have an account</strong>, so they stay on your device.</li>
      </ul>
      <p>These are needed for DayBoard to work. None are used for advertising or tracking. Clearing the site&rsquo;s data in your browser removes them.</p>
      <p>
        See the <Link href="/privacy">Privacy Policy</Link> for more.
      </p>
    </LegalPage>
  );
}
