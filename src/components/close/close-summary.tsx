"use client";

import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MonoLabel } from "@/components/ui/mono-label";
import { ResetDemo } from "@/components/demo/reset-demo";
import { ASSOCIATION_FEELINGS, COMPANION_VARIANTS, labelFor, THEMES } from "@/lib/demo/content";
import { atlasThemes, useDemo } from "@/lib/demo/store";

export function CloseSummary() {
  const { state } = useDemo();
  const { exercises, association, reflection, companion } = state;
  const statusText = (id: "association" | "sorting" | "reflection") => {
    const s = exercises[id];
    return s === "done" ? "Completed" : s === "skipped" ? "Skipped" : "Not started";
  };
  const themes = atlasThemes(state).map((t) => t.label);

  return (
    <div className="space-y-8">
      <p className="font-display text-2xl font-medium leading-snug">That&apos;s enough exploration for today.</p>

      <Card>
        <MonoLabel>Your sample choices</MonoLabel>
        <dl className="mt-4 divide-y divide-line">
          <Row label="Visual association" value={`${statusText("association")}${association.feelings.length ? `: ${association.feelings.map((f) => labelFor(ASSOCIATION_FEELINGS, f)).join(", ")}` : ""}`} />
          <Row label="Emotional sorting" value={statusText("sorting")} />
          <Row label="Guided reflection" value={`${statusText("reflection")}${reflection.decision === "accepted" ? `: ${THEMES[reflection.theme].label}` : ""}`} />
          <Row label="Atlas" value={themes.length ? themes.join(", ") : "No themes"} />
          <Row label="Companion style" value={labelFor(COMPANION_VARIANTS, companion.variant)} />
        </dl>
        <p className="mt-4 text-xs leading-relaxed text-ink-soft">Sample choices only. Nothing is saved after you leave.</p>
      </Card>

      <nav aria-label="Next steps" className="grid gap-3 sm:grid-cols-2">
        <ButtonLink href="/" variant="secondary" className="w-full">
          Return to Self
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
    <div className="grid gap-1 py-3 sm:grid-cols-[12rem_1fr]">
      <dt className="text-sm font-medium">{label}</dt>
      <dd className="text-sm text-ink-soft">{value}</dd>
    </div>
  );
}
