"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error.digest ?? "page error");
  }, [error]);
  return (
    <div className="wrap pb-32 pt-20 md:pt-32">
      <h1 className="heading text-white">Something went wrong.</h1>
      <p className="lede mt-5 max-w-[48ch]">This page didn&rsquo;t load properly. Trying again usually fixes it.</p>
      <div className="mt-8 flex flex-wrap gap-2.5">
        <button type="button" onClick={reset} className="btn btn-primary">Try again</button>
        <Link href="/" className="btn btn-secondary">Go to the home page</Link>
      </div>
    </div>
  );
}
