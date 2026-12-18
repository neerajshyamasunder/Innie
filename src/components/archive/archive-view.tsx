"use client";

import { HintCard } from "@/components/hints/hint-card";
import { Card } from "@/components/ui/card";
import { MonoLabel } from "@/components/ui/mono-label";
import { COMPANION_VARIANTS, EXERCISES, INTENTS, SAMPLE_ENTRIES, SYMBOLS, labelFor } from "@/lib/demo/content";
import { observationsFor } from "@/lib/demo/observations";
import { useDemo } from "@/lib/demo/store";

export function ArchiveVisit() {
  const { state } = useDemo();
  const intent = INTENTS.find((i) => i.id === state.intent);
  const observations = observationsFor(state);
  const statusOf = (status: string) =>
    status === "done" ? "Completed" : status === "skipped" ? "Skipped" : status === "in-progress" ? "Started" : "Not started";

  const rows = [
    { label: "What's on your mind", value: intent ? intent.label : "Not chosen" },
    ...EXERCISES.map((e) => ({ label: e.title, value: statusOf(state.flows[e.id]?.status ?? "") })),
    {
      label: "Possible connections",
      value: observations.length
        ? observations
            .map((o) => (o.status === "accepted" ? "accepted" : o.status === "rejected" ? "not kept" : o.status === "later" ? "kept for later" : "waiting"))
            .join(", ")
        : "None yet",
    },
    { label: "Companion style", value: labelFor(COMPANION_VARIANTS, state.companion.variant) },
    {
      label: "Companion symbols",
      value: state.companion.symbols.length ? state.companion.symbols.map((s) => labelFor(SYMBOLS, s)).join(", ") : "None",
    },
  ];

  return (
    <div className="space-y-4">
      <HintCard id="completed" />
      <Card>
        <MonoLabel>This visit</MonoLabel>
        <dl className="mt-4 divide-y divide-line">
          {rows.map((row) => (
            <div key={row.label} className="grid gap-1 py-3 sm:grid-cols-[13rem_1fr]">
              <dt className="text-sm font-medium">{row.label}</dt>
              <dd className="text-sm text-ink-soft">{row.value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-xs leading-relaxed text-ink-soft">
          Only your choices in this visit appear here. Nothing is saved after you leave, and a refresh clears them.
        </p>
      </Card>
    </div>
  );
}

export function SampleEntries() {
  return (
    <ul className="space-y-3">
      {SAMPLE_ENTRIES.map((entry) => (
        <li key={entry.id} id={entry.id} className="scroll-mt-6">
          <Card>
            <div className="flex items-center justify-between gap-3">
              <MonoLabel>{entry.date}</MonoLabel>
              <MonoLabel>Sample</MonoLabel>
            </div>
            <p className="mt-2 font-display text-lg font-medium">{entry.title}</p>
            <p className="mt-1 text-sm leading-relaxed text-ink-soft">{entry.excerpt}</p>
          </Card>
        </li>
      ))}
    </ul>
  );
}
