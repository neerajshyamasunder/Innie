"use client";

import { CardLink } from "@/components/ui/card-link";
import { MonoLabel } from "@/components/ui/mono-label";
import { useDemo, type ExerciseId } from "@/lib/demo/store";

const EXERCISES: { id: ExerciseId; href: string; title: string; summary: string; minutes: string }[] = [
  { id: "association", href: "/explore/association", title: "Visual association", summary: "Notice what an abstract shape brings to mind. Or pick nothing.", minutes: "About 3 min" },
  { id: "sorting", href: "/explore/sorting", title: "Emotional sorting", summary: "Choose how easy each sample word is to put into words.", minutes: "About 4 min" },
  { id: "reflection", href: "/explore/reflection", title: "Guided reflection", summary: "Explore a fictional scenario and a sample theme.", minutes: "About 5 min" },
];

export function ExploreList() {
  const { state } = useDemo();
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {EXERCISES.map((ex) => {
        const status = state.exercises[ex.id];
        return (
          <li key={ex.id}>
            <CardLink href={ex.href}>
              <div className="flex items-center justify-between gap-3">
                <MonoLabel>{ex.minutes}</MonoLabel>
                <MonoLabel>{status === "done" ? "Completed" : status === "skipped" ? "Skipped" : "Not started"}</MonoLabel>
              </div>
              <p className="mt-2 font-display text-lg font-medium">{ex.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-ink-soft">{ex.summary}</p>
            </CardLink>
          </li>
        );
      })}
    </ul>
  );
}
