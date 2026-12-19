"use client";

import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MonoLabel } from "@/components/ui/mono-label";
import { ResetDemo } from "@/components/demo/reset-demo";
import { CloseGlyph } from "@/components/illustrations";
import { COMPANION_VARIANTS, EXERCISES, labelFor } from "@/lib/demo/content";
import { atlasThemes, useDemo } from "@/lib/demo/store";

/** The same closing message at every depth. Nothing is counted as progress. */
export function CloseSummary() {
  const { state } = useDemo();
  const themes = atlasThemes(state).filter((t) => !t.example).map((t) => t.label);
  const statusOf = (status: string | undefined) =>
    status === "done" ? "Completed" : status === "skipped" ? "Skipped" : status === "in-progress" ? "Started" : "Not started";

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-5">
        <CloseGlyph className="size-16 shrink-0" />
        <p className="font-display text-2xl font-medium leading-snug">That&apos;s enough exploration for today.</p>
      </div>

      <Card>
        <MonoLabel>This visit</MonoLabel>
        <dl className="mt-4 divide-y divide-line">
          {EXERCISES.map((e) => (
            <Row key={e.id} label={e.title} value={statusOf(state.flows[e.id]?.status)} />
          ))}
          <Row label="Themes you accepted" value={themes.length ? themes.join(", ") : "None"} />
          <Row label="Companion style" value={labelFor(COMPANION_VARIANTS, state.companion.variant)} />
        </dl>
        <p className="mt-4 text-xs leading-relaxed text-ink-soft">Sample choices only. Nothing is saved after you leave.</p>
      </Card>

      <nav aria-label="Next steps" className="grid gap-3 sm:grid-cols-2">
        <ButtonLink href="/" variant="secondary" className="w-full">
          Back to Home
        </ButtonLink>
        <ButtonLink href="/atlas" variant="secondary" className="w-full">
          View Atlas
        </ButtonLink>
        <ButtonLink href="/explore" variant="secondary" className="w-full">
          Explore another exercise
        </ButtonLink>
        <div className="flex">
          <ResetDemo />
        </div>
      </nav>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid gap-1 py-3 sm:grid-cols-[13rem_1fr]">
      <dt className="text-sm font-medium">{label}</dt>
      <dd className="text-sm text-ink-soft">{value}</dd>
    </div>
  );
}
