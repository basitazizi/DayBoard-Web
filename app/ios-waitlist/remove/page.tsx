import type { Metadata } from "next";
import { TokenPage } from "@/components/waitlist/token-page";

export const metadata: Metadata = { title: "Leave the waitlist", robots: { index: false, follow: false }, referrer: "no-referrer" };

export default async function RemovePage({ searchParams }: { searchParams: Promise<{ token?: string; status?: string }> }) {
  const { token, status } = await searchParams;
  return (
    <TokenPage
      action="/api/waitlist/remove"
      token={token}
      status={status}
      copy={{ title: "Leave the waitlist?", body: "Press the button and your email address and name are deleted from the list.", button: "Remove me" }}
      done={{ title: "You’ve been removed.", body: "Your entry has been deleted. You won’t get any more emails about the iPhone app." }}
    />
  );
}
