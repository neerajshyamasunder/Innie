import type { Metadata } from "next";
import Link from "next/link";
import { LiveCompanion } from "@/components/demo/live-companion";
import { ResetDemo } from "@/components/demo/reset-demo";
import { ButtonLink } from "@/components/ui/button";
import { MonoLabel } from "@/components/ui/mono-label";

export const metadata: Metadata = { title: "Self" };

export default function SelfPage() {
  return (
    <div className="pattern-dots min-h-dvh pb-12">
      <main id="main" className="mx-auto max-w-3xl space-y-12 px-5 pt-8 sm:px-6 sm:pt-14">
        <section aria-labelledby="welcome-title" className="grid items-center gap-8 sm:grid-cols-[1fr_auto]">
          <div className="space-y-5">
            <MonoLabel>Self / 01</MonoLabel>
            <h1 id="welcome-title" className="font-display text-4xl font-medium leading-tight tracking-tight sm:text-5xl">
              Hello, human.
            </h1>
            <p className="font-display text-lg text-ink-soft">Human. Undefined.</p>
            <p className="max-w-md text-base leading-relaxed">
              A portfolio experiment in self-discovery. Explore with sample responses. Nothing personal is
              needed.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <ButtonLink href="/explore/association">Begin exploration</ButtonLink>
              <ButtonLink href="/explore" variant="secondary">
                Explore the demo without the guided start
              </ButtonLink>
            </div>
          </div>
          <div className="mx-auto">
            <LiveCompanion size={220} />
          </div>
        </section>

        <section aria-labelledby="companion-title" className="space-y-3 border-t border-line pt-8">
          <h2 id="companion-title" className="font-display text-xl font-medium">
            About your companion
          </h2>
          <p className="max-w-lg text-base leading-relaxed text-ink-soft">
            The companion is an abstract shape. It changes only when you choose a change, and you can undo it. It
            never measures your mood, never fades from inactivity, and shows no score.
          </p>
          <Link href="/companion" className="inline-block text-sm font-medium text-primary underline-offset-4 hover:underline">
            Choose a style
          </Link>
        </section>

        <section aria-labelledby="reset-title" className="space-y-3 border-t border-line pt-8">
          <h2 id="reset-title" className="font-display text-xl font-medium">
            Start again
          </h2>
          <p className="text-sm text-ink-soft">Clears every choice from this visit and returns the demo to its first state.</p>
          <ResetDemo />
        </section>
      </main>
    </div>
  );
}
