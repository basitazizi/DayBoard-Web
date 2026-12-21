import type { Metadata } from "next";
import { ProsePage } from "@/components/prose-page";

export const metadata: Metadata = {
  title: "Technology",
  description: "How DayBoard is built: the web app, the Android app, the native iPhone app and the services behind them.",
  alternates: { canonical: "/technology" }
};

export default function TechnologyPage() {
  return (
    <ProsePage title="How DayBoard is built." intro={<p>For the curious. What each version is made with, and which outside services it uses.</p>}>
      <h2>On the web</h2>
      <p>
        The web app is built with Next.js, React and TypeScript and hosted on Vercel. Accounts and data for signed-in people are stored with Supabase, on
        a Postgres database where row-level security lets each person read and change only their own records.
      </p>
      <h2>On Android</h2>
      <p>The Android app, on Google Play, runs the same DayBoard as the web inside a native shell, so both always have the same features. Reminders are handed to Android so they arrive even when the app is closed.</p>
      <h2>On iPhone</h2>
      <p>
        The iPhone app is native: Swift and SwiftUI, with WidgetKit for widgets and ActivityKit for Live Activities. Smart Scan uses Apple&rsquo;s Vision
        framework to read photos on the device. It uses the same account and data as the web and Android.
      </p>
      <h2>Outside services</h2>
      <ul>
        <li><strong>Supabase</strong> for accounts and data.</li>
        <li><strong>Vercel</strong> for hosting.</li>
        <li><strong>Anthropic</strong> for the full assistant, used only when you&rsquo;re signed in and ask an open question or add from a photo.</li>
        <li><strong>Cloudflare Turnstile</strong> to tell people from bots when signing up with email.</li>
        <li><strong>Canvas calendar feeds</strong>, read only if you connect one.</li>
      </ul>
      <h2>This website</h2>
      <p>
        This site is separate from the app. It&rsquo;s static Next.js with no analytics, no tracking and no cookies of its own. The demos run entirely in
        your browser with sample data.
      </p>
    </ProsePage>
  );
}
