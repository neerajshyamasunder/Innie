"use client";

import { Card } from "@/components/ui/card";
import { MonoLabel } from "@/components/ui/mono-label";
import { ASSOCIATION_FEELINGS, COMPANION_VARIANTS, SAMPLE_ENTRIES, labelFor } from "@/lib/demo/content";
import { useDemo } from "@/lib/demo/store";

export function ArchiveVisit() {
  const { state } = useDemo();
  const { association, sorting, reflection, companion } = state;
  const placedCount = Object.values(sorting.placements).filter((c) => c && c !== "skip").length;

  const rows = [
    {
      label: "Visual association",
      value: association.feelings.length
        ? association.feelings.map((f) => labelFor(ASSOCIATION_FEELINGS, f)).join(", ")
        : "Nothing chosen",
    },
    { label: "Emotional sorting", value: placedCount ? `${placedCount} sample ${placedCount === 1 ? "word" : "words"} placed` : "Nothing placed" },
    {
      label: "Guided reflection",
      value:
        reflection.decision === "accepted"
          ? "Theme accepted"
          : reflection.decision === "declined"
            ? "Theme declined"
            : reflection.feeling
              ? "Feeling explored"
              : "Not started",
    },
    { label: "Companion style", value: labelFor(COMPANION_VARIANTS, companion.variant) },
  ];

  return (
    <Card>
      <MonoLabel>This visit</MonoLabel>
      <dl className="mt-4 divide-y divide-line">
        {rows.map((row) => (
          <div key={row.label} className="grid gap-1 py-3 sm:grid-cols-[12rem_1fr]">
            <dt className="text-sm font-medium">{row.label}</dt>
            <dd className="text-sm text-ink-soft">{row.value}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 text-xs leading-relaxed text-ink-soft">
        Only your choices in this visit appear here. Nothing is saved after you leave, and a refresh clears
        them.
      </p>
    </Card>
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
