"use client";

import Link from "next/link";
import { useState } from "react";
import { Companion } from "@/components/companion/companion";
import { OptionButton } from "@/components/ui/option-button";
import { ASSOCIATION_DETAILS, ASSOCIATION_FEELINGS } from "@/lib/demo/content";
import { useDemo } from "@/lib/demo/store";
import { ExerciseShell } from "./exercise-shell";

export function AssociationExercise() {
  const { state, dispatch } = useDemo();
  const [wordsOnly, setWordsOnly] = useState(false);
  const { feelings, detail } = state.association;

  return (
    <ExerciseShell
      id="association"
      index="Explore / 02"
      title="Visual association"
      intro="There are no right answers. Pick as many as fit, none at all, or skip this."
      skipHref="/explore/sorting"
    >
      <section aria-labelledby="shape-title" className="space-y-4">
        <h2 id="shape-title" className="sr-only">
          The shape
        </h2>
        {!wordsOnly && (
          <figure className="flex justify-center rounded-lg border border-line bg-surface p-6">
            <Companion
              variant="contour"
              seed={7}
              showCore={false}
              size={240}
              label="An abstract shape: three uneven outlines layered over each other, in deep teal on pale mint."
            />
          </figure>
        )}
        <p className="text-sm leading-relaxed text-ink-soft">
          <span className="font-medium text-ink">Description. </span>
          Three uneven outlines overlap in deep teal on pale mint. The edges are soft, and no two lines
          are the same width.
        </p>
        <button
          type="button"
          aria-pressed={wordsOnly}
          onClick={() => setWordsOnly((v) => !v)}
          className="rounded-xs text-sm font-medium text-primary underline-offset-4 hover:underline"
        >
          {wordsOnly ? "Show the image again" : "Use words only"}
        </button>
      </section>

      <fieldset className="space-y-3">
        <legend className="font-display text-xl font-medium">What does this bring to mind?</legend>
        <p className="text-sm text-ink-soft">Choose any number, or none.</p>
        <div className="grid gap-2 sm:grid-cols-2">
          {ASSOCIATION_FEELINGS.map((f) => (
            <OptionButton
              key={f.id}
              pressed={feelings.includes(f.id)}
              onClick={() => dispatch({ type: "toggleFeeling", feeling: f.id })}
            >
              {f.label}
            </OptionButton>
          ))}
        </div>
      </fieldset>

      <fieldset className="space-y-3">
        <legend className="font-display text-xl font-medium">Which detail drew your attention?</legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {ASSOCIATION_DETAILS.map((d) => (
            <OptionButton
              key={d.id}
              pressed={detail === d.id}
              onClick={() => dispatch({ type: "setDetail", detail: d.id })}
            >
              {d.label}
            </OptionButton>
          ))}
        </div>
      </fieldset>

      <div className="flex flex-wrap gap-3 pt-2">
        <Link
          href="/explore/sorting"
          onClick={() => dispatch({ type: "exercise", id: "association", status: "done" })}
          className="inline-flex h-11 items-center rounded-md bg-primary px-5 text-sm font-medium text-on-primary hover:bg-primary/90"
        >
          Continue to sorting
        </Link>
      </div>
    </ExerciseShell>
  );
}
