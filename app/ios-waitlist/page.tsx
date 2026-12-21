import type { Metadata } from "next";
import Link from "next/link";
import { IPhoneFrame } from "@/components/devices";
import { WaitlistForm } from "@/components/waitlist/waitlist-form";
import { APP_URL, IOS_SCREENS } from "@/lib/site";
import { isWaitlistOpen } from "@/lib/waitlist/config";

export const metadata: Metadata = {
  title: "Join the iOS waitlist",
  description: "DayBoard for iPhone is preparing for TestFlight. Leave your email to hear when the beta opens.",
  alternates: { canonical: "/ios-waitlist" }
};

export default function WaitlistPage() {
  const open = isWaitlistOpen();
  const preview = !open && process.env.NODE_ENV !== "production";
  const today = IOS_SCREENS.today;

  return (
    <div className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-52 top-28 size-[900px] bg-[radial-gradient(50%_50%_at_50%_50%,rgba(192,192,192,.13),transparent_70%)]"
      />
      <div className="wrap relative grid items-start gap-14 pb-28 pt-14 md:pt-28 lg:grid-cols-[minmax(0,1fr)_420px] lg:gap-24">
        <div>
          <p className="mb-4 text-[15px] text-silver">DayBoard for iPhone, preparing for TestFlight</p>
          <h1 className="display text-[clamp(3.25rem,2rem+5vw,5.5rem)] text-white">
            Be first on
            <br />
            iPhone.
          </h1>
          <p className="lede mt-6 max-w-[520px]">
            The native app for iPhone is nearly ready to test. Leave your email and we&rsquo;ll send one message when the TestFlight beta opens, and one
            when DayBoard arrives on the App Store.
          </p>

          {open ? (
            <WaitlistForm mode="live" siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY} />
          ) : preview ? (
            <>
              <p role="note" className="mt-8 max-w-[520px] rounded-2xl border border-dashed border-line-strong px-4 py-3 text-sm text-silver">
                Preview on this computer only. The waitlist isn&rsquo;t connected, so nothing you enter is sent anywhere.
              </p>
              <WaitlistForm mode="preview" />
            </>
          ) : (
            <div className="mt-10 max-w-[520px] rounded-[20px] border border-line bg-[#0b0b0b] p-7">
              <h2 className="text-[22px] font-medium tracking-[-0.02em] text-white">Sign-ups open soon.</h2>
              <p className="mt-2.5 leading-relaxed text-mute">
                The waitlist isn&rsquo;t taking emails yet. Until it opens, you can use DayBoard in Safari on your iPhone.
              </p>
              <a href={APP_URL} className="btn btn-secondary mt-5">
                Open DayBoard
              </a>
            </div>
          )}

          <ul className="mt-12 grid max-w-[520px] gap-2.5 text-sm leading-relaxed text-mute-2">
            <li>We keep only your email, the optional first name, and when you agreed.</li>
            <li>
              Every email has a link to remove yourself, and you can ask us to{" "}
              <Link href="/data-deletion" className="underline underline-offset-[3px]">
                delete your entry
              </Link>{" "}
              at any time.
            </li>
            <li>No dates are promised. We&rsquo;ll write when there&rsquo;s something to try.</li>
          </ul>
        </div>

        <div className="lg:pt-2.5">
          {today ? (
            <IPhoneFrame src={today} alt="DayBoard for iPhone, Today tab" className="mx-auto w-[64%] max-w-[318px] lg:ml-auto lg:mr-0 lg:w-full" />
          ) : (
            <dl className="grid gap-6 border-t border-line pt-6 lg:mt-24">
              {[
                ["Native", "Swift and SwiftUI, made for iPhone."],
                ["Widgets and Live Activities", "Your next class on the Home Screen, the Lock Screen and in the Dynamic Island."],
                ["Smart Scan", "Photograph a timetable. It’s read on your iPhone, and you choose what to add."]
              ].map(([t, d]) => (
                <div key={t}>
                  <dt className="font-medium text-white">{t}</dt>
                  <dd className="mt-1.5 text-[15px] leading-relaxed text-mute">{d}</dd>
                </div>
              ))}
            </dl>
          )}
          {!today && (
            <Link href="/ios" className="text-link mt-6 inline-block text-sm text-white">
              More about DayBoard for iPhone
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
