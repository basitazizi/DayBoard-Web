import Link from "next/link";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="wrap pb-32 pt-20 md:pt-32">
      <p className="mb-4 text-[15px] text-mute-2">404</p>
      <h1 className="display text-[clamp(3rem,2rem+5vw,6rem)] text-white">
        Not on
        <br />
        the schedule.
      </h1>
      <p className="lede mt-6 max-w-[48ch]">This page doesn&rsquo;t exist, or it moved. Try one of these instead.</p>
      <div className="mt-8 flex flex-wrap gap-2.5">
        <Link href="/" className="btn btn-primary">Go to the home page</Link>
        <Link href="/support" className="btn btn-secondary">Get help</Link>
      </div>
      <p className="mt-6 text-sm text-mute-2">
        Looking for the planner itself? It lives at <a href="https://dayboard.dev" className="text-link text-white">dayboard.dev</a>.
      </p>
    </div>
  );
}
