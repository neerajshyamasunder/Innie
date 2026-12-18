import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Companion } from "@/components/companion/companion";
import { Card } from "@/components/ui/card";
import { MonoLabel } from "@/components/ui/mono-label";
import { SectionHeading } from "@/components/ui/section-heading";
import { CardLink } from "@/components/home/section-card-link";
import { Wordmark } from "@/components/brand/wordmark";
import {
  sampleCompanion,
  sampleEntries,
  sampleUser,
  samplePatterns,
  todayPrompt,
} from "@/lib/mock/data";

export const metadata: Metadata = { title: "Self" };

export default function SelfPage() {
  return (
    <div className="pattern-dots min-h-dvh pb-28 sm:pb-12">
      <header className="mx-auto flex max-w-3xl items-center justify-between px-5 pt-6 sm:px-6">
        <Wordmark />
        <MonoLabel>Sample data</MonoLabel>
      </header>

      <main id="main" className="mx-auto max-w-3xl space-y-10 px-5 pt-8 sm:px-6 sm:pt-12">
        <section aria-labelledby="greeting" className="grid items-center gap-6 sm:grid-cols-[1fr_auto]">
          <div>
            <MonoLabel>Self / 01</MonoLabel>
            <h1 id="greeting" className="mt-2 font-display text-3xl font-medium leading-tight tracking-tight sm:text-4xl">
              {sampleUser.greeting}, {sampleUser.name.split(" ")[0]}.
            </h1>
            <p className="mt-3 max-w-md text-base leading-relaxed text-ink-soft">
              A quiet space to notice what you feel, think and value. Nothing here is scored.
            </p>
          </div>
          <div className="mx-auto sm:mx-0">
            <Companion
              state={sampleCompanion}
              size={200}
              label="Your companion. An abstract shape that grows only when you choose to add to it."
            />
          </div>
        </section>

        <section aria-labelledby="prompt-title">
          <Card>
            <MonoLabel>{todayPrompt.kicker}</MonoLabel>
            <h2 id="prompt-title" className="mt-2 font-display text-xl font-medium tracking-tight">
              {todayPrompt.question}
            </h2>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href="/archive"
                className="inline-flex h-11 items-center rounded-md bg-primary px-5 text-sm font-medium text-on-primary hover:bg-primary/90"
              >
                Write a reflection
              </Link>
              <Link
                href="/explore"
                className="inline-flex h-11 items-center rounded-md border border-primary px-5 text-sm font-medium text-primary hover:bg-primary-soft"
              >
                Explore instead
              </Link>
            </div>
            {todayPrompt.skippable && (
              <p className="mt-4 text-xs text-ink-soft">You can skip this at any time. No penalty.</p>
            )}
          </Card>
        </section>

        <section aria-labelledby="recent-title" className="space-y-4">
          <SectionHeading index="Archive / 02" title="Recent reflections" aside={<Link href="/archive" className="text-sm font-medium text-primary underline-offset-4 hover:underline">All entries</Link>} />
          <ul className="grid gap-3 sm:grid-cols-2">
            {sampleEntries.map((entry) => (
              <li key={entry.id}>
                <CardLink href="/archive">
                  <MonoLabel>{entry.date}</MonoLabel>
                  <p className="mt-2 font-display text-lg font-medium">{entry.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft">{entry.excerpt}</p>
                </CardLink>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="atlas-title" className="space-y-4">
          <SectionHeading index="Atlas / 03" title="Confirmed patterns" aside={<Link href="/atlas" className="inline-flex items-center gap-1 text-sm font-medium text-primary underline-offset-4 hover:underline">Open Atlas <ArrowUpRight aria-hidden="true" className="size-4" /></Link>} />
          <ul className="space-y-3">
            {samplePatterns.map((pattern) => (
              <li key={pattern.id} className="flex items-start gap-4 rounded-lg border border-line p-4">
                <span aria-hidden="true" className="mt-2 size-2 shrink-0 rounded-full bg-primary" />
                <div>
                  <p className="font-medium">{pattern.title}</p>
                  <p className="mt-1 text-sm text-ink-soft">{pattern.note}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}
