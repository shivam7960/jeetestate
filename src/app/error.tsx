"use client";

import Link from "next/link";

/** Shown when a page fails while loading, so the visitor can try again instead of seeing a blank screen. */
export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="container-width py-28 text-center">
      <h1 className="font-display text-4xl text-ink">Something went wrong</h1>
      <p className="mx-auto mt-4 max-w-md text-slate">The page could not be loaded. Please try again, or contact us and we will help you directly.</p>
      <div className="mt-8 flex justify-center gap-3">
        <button type="button" onClick={() => reset()} className="btn btn-ink">Try again</button>
        <Link href="/" className="btn btn-outline-dark">Go home</Link>
      </div>
    </section>
  );
}
