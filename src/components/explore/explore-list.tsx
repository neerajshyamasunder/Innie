"use client";

import { CardLink } from "@/components/ui/card-link";
import { MonoLabel } from "@/components/ui/mono-label";
import { EXERCISES } from "@/lib/demo/content";
import { useDemo } from "@/lib/demo/store";

export function ExploreList() {
  const { state } = useDemo();
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {EXERCISES.map((ex) => {
        const status = state.flows[ex.id]?.status;
        const label = status === "done" ? "Completed" : status === "skipped" ? "Skipped" : status === "in-progress" ? "In progress" : "Not started";
        return (
          <li key={ex.id}>
            <CardLink href={`/explore/${ex.id}`}>
              <MonoLabel>{label}</MonoLabel>
              <p className="mt-2 font-display text-lg font-medium">{ex.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-ink-soft">{ex.summary}</p>
            </CardLink>
          </li>
        );
      })}
    </ul>
  );
}
