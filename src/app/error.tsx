"use client";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main className="narrow stack">
      <h1>Something went wrong</h1>
      <p>
        Your saved records have not been changed by this message. Try again, and if it keeps
        happening, check that your Supabase project is not paused.
      </p>
      <button onClick={reset}>Try again</button>
    </main>
  );
}
