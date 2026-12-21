import type { Metadata } from "next";
import { LaptopFrame, MonitorFrame } from "@/components/devices";
import { FeatureList, Section } from "@/components/prose-page";
import { APP_HOST, APP_URL, WALL_DISPLAY_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "DayBoard on the web",
  description: "Use DayBoard in any browser at dayboard.dev, with no install. Includes the wall display for a spare monitor or tablet.",
  alternates: { canonical: "/web-app" }
};

export default function WebAppPage() {
  return (
    <>
      <section className="wrap pb-16 pt-16 md:pt-28">
        <p className="mb-4 inline-flex items-center gap-2 text-[15px] text-white">
          <span aria-hidden="true" className="size-[7px] rounded-full bg-white" />
          In your browser
        </p>
        <h1 className="display max-w-[13ch] text-[clamp(3rem,2rem+5vw,6rem)] text-white">DayBoard on the web.</h1>
        <p className="lede mt-6 max-w-[54ch]">Open {APP_HOST} on any computer. Nothing to install, and it works without an account.</p>
        <div className="mt-8 flex flex-wrap gap-2.5">
          <a href={APP_URL} className="btn btn-primary">
            Open DayBoard
          </a>
          <a href={WALL_DISPLAY_URL} className="btn btn-secondary">
            Open the wall display
          </a>
        </div>
      </section>
      <div className="wrap pb-28 md:pb-40">
        <LaptopFrame
          src="/screens/desktop-night.webp"
          alt="DayBoard in a web browser: Up next, today's plan and the morning brief"
          className="mx-auto max-w-[980px]"
          sizes="(min-width: 1024px) 980px, 100vw"
        />
        <p className="mt-6 text-center text-[13px] text-mute-2">A real screen, with sample data.</p>
      </div>

      <Section
        id="wall"
        title="The wall display"
        intro="A full-screen view for a spare monitor, an old tablet or a TV. A big clock, what’s up next and what’s due soon, updating as your day moves."
      >
        <MonitorFrame src="/screens/display.webp" alt="DayBoard wall display with the time, up next and due soon" className="mx-auto max-w-[1000px]" />
      </Section>

      <Section id="web-details" title="Good to know">
        <FeatureList
          items={[
            ["Keyboard friendly", "Search everything with Ctrl+K or ⌘K."],
            ["Voice and photo add", "Say or photograph what to add. Photo add and the full assistant need an account."],
            ["Day and night", "Light and dark themes, or follow your system."],
            ["Backup", "Download a copy of all your data from Settings → General → Backup."]
          ]}
        />
      </Section>
    </>
  );
}
