import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/legal";
import { ThirdPartyLinks } from "@/components/third-party-links";
import { COMPANY, CONTACT_EMAIL, PRIVACY_UPDATED } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "The terms for using DayBoard.",
  alternates: { canonical: "/terms" }
};

/** Fields the owner must supply before launch. Shown plainly rather than guessed. */
const TBC = "[to be confirmed before launch]";

export default function TermsPage() {
  return (
    <LegalPage
      updated={PRIVACY_UPDATED}
      title="Terms of Service"
      intro={
        <p>
          DayBoard is made by {COMPANY.name}, the name of its independent developer (&ldquo;we&rdquo;). {COMPANY.name} is not a registered company.
          These terms are an agreement between you and us for using DayBoard on the web, Android and iPhone. By using DayBoard you agree to them. If
          you don&rsquo;t agree, please don&rsquo;t use it.
        </p>
      }
    >
      <h2>Who can use DayBoard</h2>
      <p>DayBoard is meant for people aged 13 and over. If you are under the age of majority where you live, a parent or guardian should agree to these terms with you.</p>

      <h2>Your account</h2>
      <p>You can use DayBoard without an account. If you create one, keep your sign-in details safe and tell us if you think someone else has used it. You can delete your account at any time.</p>

      <h2>Your content</h2>
      <p>
        What you add to DayBoard stays yours. You give us permission to store, copy and display it only as needed to run DayBoard for you, as described in
        the <Link href="/privacy">Privacy Policy</Link>.
      </p>

      <h2>Using DayBoard fairly</h2>
      <ul>
        <li>Don&rsquo;t break the law with it, or use it to harm others.</li>
        <li>Don&rsquo;t try to get into other people&rsquo;s data, or to disrupt, overload or reverse engineer the service.</li>
        <li>Don&rsquo;t use automated means to create accounts or join the waitlist.</li>
      </ul>
      <p>We may suspend accounts that break these rules.</p>

      <h2>The assistant and planning suggestions</h2>
      <p>
        The assistant, study planning and Smart Scan can make mistakes. Check dates, times and anything important against the original source, such as
        your school or Canvas. You are responsible for meeting your own deadlines.
      </p>

      <h2>Other services</h2>
      <p>
        DayBoard relies on the services below, and can read a Canvas calendar feed you provide. When you use them through DayBoard, their own terms
        and privacy policies also apply. DayBoard isn&rsquo;t affiliated with, endorsed by or sponsored by any of them, or by any school.
      </p>
      <ThirdPartyLinks />

      <h2>Beta software</h2>
      <p>Beta versions, such as the iPhone app on TestFlight, are for testing. They may be unfinished, change, or lose data. Keep anything important elsewhere too.</p>

      <h2>Price</h2>
      <p>
        DayBoard is free and has no ads. We may offer optional paid features in the future. If we do, we will say clearly what costs what before you
        are charged, any payment will need your agreement, and these terms will be updated first.
      </p>

      <h2>Changes and availability</h2>
      <p>We may change, add or remove features, and may stop offering DayBoard. If we plan to shut it down, we will try to give notice so you can download your data.</p>

      <h2>No warranty</h2>
      <p>To the extent the law allows, DayBoard is provided &ldquo;as is&rdquo;, without warranties of any kind. Nothing in these terms limits rights you have under consumer law that cannot be limited.</p>

      <h2>Liability</h2>
      <p>To the extent the law allows, we are not liable for indirect or consequential losses, or for missed deadlines or lost data arising from your use of DayBoard.</p>

      <h2>Law</h2>
      <p>These terms are governed by the laws of {COMPANY.country || TBC}.</p>

      <h2>Changes to these terms</h2>
      <p>If these terms change, the date at the top will change. If a change matters, we will tell you in the app or by email before it applies.</p>

      <h2>Contact</h2>
      <p>
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
      </p>
    </LegalPage>
  );
}
