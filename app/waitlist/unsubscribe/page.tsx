import type { Metadata } from "next";
import Link from "next/link";
import { waitlistConfig } from "@/lib/waitlist/config";
import { verifyUnsubscribe } from "@/lib/waitlist/crypto";

export const metadata: Metadata = {
  title: "Unsubscribe",
  robots: { index: false, follow: false },
  alternates: { canonical: "/waitlist/unsubscribe" }
};
export const dynamic = "force-dynamic";

type Search = Promise<Record<string, string | string[] | undefined>>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

/**
 * Opening the link changes nothing (mail scanners open every link). The button posts to
 * /api/waitlist/unsubscribe, which checks the signature again before it does anything.
 */
export default async function UnsubscribePage({ searchParams }: { searchParams: Search }) {
  const sp = await searchParams;
  const status = one(sp.status);
  const e = one(sp.e);
  const t = one(sp.t);
  const cfg = waitlistConfig();
  const email = cfg && e && t ? verifyUnsubscribe(cfg.signingSecret, e, t) : null;

  let title: string;
  let body: React.ReactNode;
  let action: React.ReactNode = null;

  if (status === "done") {
    title = "You’re unsubscribed.";
    body = "You won’t get any more emails about the DayBoard iPhone app. If you change your mind, you can join again from the waitlist page.";
    action = (
      <Link href="/waitlist" className="btn btn-secondary mt-6">
        Back to the waitlist
      </Link>
    );
  } else if (status === "error") {
    title = "That didn’t work.";
    body = "Something went wrong on our side and you’re still subscribed. Please open the link from your email again in a few minutes.";
  } else if (email) {
    title = "Unsubscribe from the iOS waitlist?";
    body = (
      <>
        <b className="break-all font-medium text-white">{email}</b> will stop getting emails about the DayBoard iPhone beta and launch.
      </>
    );
    action = (
      <form method="post" action={`/api/waitlist/unsubscribe?e=${encodeURIComponent(e!)}&t=${encodeURIComponent(t!)}`} className="mt-6">
        <button type="submit" className="btn btn-primary">
          Unsubscribe
        </button>
      </form>
    );
  } else {
    title = "This link doesn’t work.";
    body = (
      <>
        It may have been copied only in part. Open the unsubscribe link from your DayBoard email again, or{" "}
        <Link href="/contact" className="text-link text-white">
          contact us
        </Link>{" "}
        and we&rsquo;ll remove you.
      </>
    );
  }

  return (
    <div className="wrap pb-28 pt-16 md:pt-28">
      <div className="fade-in max-w-[560px]">
        <p className="mb-4 text-[15px] text-silver">DayBoard iOS waitlist</p>
        <h1 className="display text-[clamp(2.25rem,1.6rem+2.6vw,3.5rem)] text-white">{title}</h1>
        <p className="lede mt-5" role={status ? "status" : undefined}>
          {body}
        </p>
        {action}
      </div>
    </div>
  );
}
