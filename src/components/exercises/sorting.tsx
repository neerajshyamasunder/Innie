"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { OptionButton } from "@/components/ui/option-button";
import { SORT_CHOICES, WORDS, labelFor, type WordId } from "@/lib/demo/content";
import { useDemo } from "@/lib/demo/store";
import { ExerciseShell } from "./exercise-shell";

export function SortingExercise() {
  const { state, dispatch } = useDemo();
  const [selected, setSelected] = useState<WordId | null>(null);
  const placements = state.sorting.placements;
  const selectedLabel = selected ? labelFor(WORDS, selected) : "";
  const hasAny = Object.keys(placements).length > 0;

  return (
    <ExerciseShell
      id="sorting"
      index="Explore / 03"
      title="Emotional sorting"
      intro="Pick a word, then choose how easy it is for you to put into words. Placing none is fine."
      skipHref="/explore/reflection"
    >
      <p className="rounded-md border border-line px-4 py-3 text-sm text-ink-soft">
        These are sample choices, not a psychological test.
      </p>

      <section aria-labelledby="words-title" className="space-y-3">
        <h2 id="words-title" className="font-display text-lg font-medium">
          Sample words
        </h2>
        <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {WORDS.map((word) => {
            const choice = placements[word.id];
            const pressed = selected === word.id;
            return (
              <li key={word.id}>
                <button
                  type="button"
                  aria-pressed={pressed}
                  onClick={() => setSelected(word.id)}
                  className={`flex min-h-16 w-full flex-col items-start justify-center rounded-md border px-3 py-2 text-left transition-colors duration-200 ${
                    pressed ? "border-primary bg-primary-soft" : "border-line bg-canvas hover:border-primary/60"
                  }`}
                >
                  <span className="font-medium text-ink">{word.label}</span>
                  <span className="mt-1 text-xs text-ink-soft">
                    {choice ? labelFor(SORT_CHOICES, choice) : "Not placed"}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      {selected && (
        <section aria-labelledby="choose-title" className="space-y-3">
          <h2 id="choose-title" className="font-display text-lg font-medium">
            How easy is it to express {selectedLabel.toLowerCase()}?
          </h2>
          <div className="grid gap-2 sm:grid-cols-2">
            {SORT_CHOICES.map((c) => (
              <OptionButton
                key={c.id}
                pressed={placements[selected] === c.id}
                onClick={() => dispatch({ type: "sort", word: selected, choice: c.id })}
              >
                {c.label}
              </OptionButton>
            ))}
          </div>
        </section>
      )}

      <div className="flex flex-wrap gap-3">
        <Button
          variant="secondary"
          onClick={() => dispatch({ type: "undoSort" })}
          disabled={state.sorting.history.length === 0}
        >
          Undo last choice
        </Button>
      </div>

      <section aria-labelledby="summary-title" className="space-y-3 border-t border-line pt-6">
        <h2 id="summary-title" className="font-display text-lg font-medium">
          Your sample choices
        </h2>
        <dl className="grid gap-4 sm:grid-cols-3">
          {SORT_CHOICES.filter((c) => c.id !== "skip").map((group) => {
            const words = WORDS.filter((w) => placements[w.id] === group.id).map((w) => w.label);
            return (
              <div key={group.id}>
                <dt className="text-sm font-medium">{group.label}</dt>
                <dd className="mt-1 text-sm text-ink-soft">{words.length ? words.join(", ") : "None yet"}</dd>
              </div>
            );
          })}
        </dl>
      </section>

      <div className="flex flex-wrap gap-3 pt-2">
        <Link
          href="/explore/reflection"
          onClick={() => {
            if (hasAny) dispatch({ type: "exercise", id: "sorting", status: "done" });
          }}
          className="inline-flex h-11 items-center rounded-md bg-primary px-5 text-sm font-medium text-on-primary hover:bg-primary/90"
        >
          Continue to reflection
        </Link>
      </div>
    </ExerciseShell>
  );
}
