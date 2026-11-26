import { publicEnv } from "@/lib/env";

/** Phase 0 placeholder. Replaced by the US edition homepage in Phase 4. */
export default function HomePage() {
  return (
    <main id="main" className="mx-auto flex min-h-dvh max-w-3xl flex-col justify-center px-6 py-16">
      <p className="text-sm font-medium tracking-wide text-[var(--color-muted)] uppercase">
        Coming soon
      </p>
      <h1 className="mt-3 font-serif text-4xl leading-tight font-semibold sm:text-5xl">
        {publicEnv.NEXT_PUBLIC_SITE_NAME}
      </h1>
      <p className="mt-4 text-lg text-[var(--color-muted)]">
        Independent international news. This site is under construction.
      </p>
    </main>
  );
}
