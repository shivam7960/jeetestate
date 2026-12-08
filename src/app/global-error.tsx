"use client";

/** Last safety net, used only if the main layout itself fails. It needs its own <html> and <body>. */
export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "system-ui, sans-serif", textAlign: "center", padding: "6rem 1.5rem", color: "#0f1b2a" }}>
        <h1 style={{ fontSize: "2rem", marginBottom: "1rem" }}>Something went wrong</h1>
        <p style={{ maxWidth: "28rem", margin: "0 auto 2rem", color: "#59616c" }}>Please try again in a moment.</p>
        <button type="button" onClick={() => reset()} style={{ background: "#0f1b2a", color: "#fff", padding: "0.75rem 1.5rem", border: 0, cursor: "pointer" }}>
          Try again
        </button>
      </body>
    </html>
  );
}
