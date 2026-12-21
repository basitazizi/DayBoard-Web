import type { Metadata } from "next";
import { TokenPage } from "@/components/waitlist/token-page";

export const metadata: Metadata = { title: "Confirm your email", robots: { index: false, follow: false }, referrer: "no-referrer" };

export default async function ConfirmPage({ searchParams }: { searchParams: Promise<{ token?: string; status?: string }> }) {
  const { token, status } = await searchParams;
  return (
    <TokenPage
      action="/api/waitlist/confirm"
      token={token}
      status={status}
      copy={{ title: "Confirm your email.", body: "Press the button to join the DayBoard iPhone waitlist.", button: "Confirm" }}
      done={{ title: "You’re on the list.", body: "We’ll email you when the TestFlight beta opens. Every email has a link to remove yourself." }}
    />
  );
}
