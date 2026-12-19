import type { Metadata } from "next";
import { IntentPicker } from "@/components/demo/intent-picker";
import { LiveCompanion } from "@/components/demo/live-companion";
import { ResetDemo } from "@/components/demo/reset-demo";
import { MonoLabel } from "@/components/ui/mono-label";
import { HorizonBand } from "@/components/illustrations";
import Link from "next/link";

export const metadata: Metadata = { title: "Home" };

export default function SelfPage() {
  return (
    <div className="pattern-dots min-h-dvh pb-12">
      <main id="main" className="mx-auto max-w-3xl space-y-12 px-5 pt-8 sm:px-6 sm:pt-14">
        <section aria-labelledby="welcome-title" className="grid items-center gap-8 sm:grid-cols-[1fr_auto]">
          <div className="space-y-4">
            <MonoLabel>Home / 01</MonoLabel>
            <h1 id="welcome-title" className="font-display text-4xl font-medium leading-tight tracking-tight sm:text-5xl">
              Hello, human.
            </h1>
            <p className="font-display text-lg text-ink-soft">Human. Undefined.</p>
            <p className="max-w-md text-base leading-relaxed">
              A portfolio experiment in self-discovery. Explore with sample responses. Nothing personal is needed.
            </p>
          </div>
          <div className="mx-auto">
            <LiveCompanion size={200} />
          </div>
        </section>

        <HorizonBand />

        <IntentPicker />

        <section aria-labelledby="companion-title" className="space-y-3 border-t border-line pt-8">
          <h2 id="companion-title" className="font-display text-xl font-medium">
            About your companion
          </h2>
          <p className="max-w-lg text-base leading-relaxed text-ink-soft">
            The companion is an abstract shape. It reacts to what you do, and changes only when you choose a change. It
            never measures your mood, never fades from inactivity, and shows no score.
          </p>
          <Link href="/companion" className="inline-block text-sm font-medium text-primary underline-offset-4 hover:underline">
            Choose a style and symbols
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
