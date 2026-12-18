"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { OptionButton } from "@/components/ui/option-button";
import {
  EXAMPLE_THEME_IDS,
  EXPLANATIONS,
  REFLECTION_FEELINGS,
  THEMES,
} from "@/lib/demo/content";
import { useDemo } from "@/lib/demo/store";
import { ExerciseShell } from "./exercise-shell";

const SUGGESTED = "making-room" as const;

export function ReflectionExercise() {
  const { state, dispatch } = useDemo();
  const r = state.reflection;
  const decided = r.decision !== null;

  const decisionText =
    r.decision === "accepted"
      ? `"${THEMES[r.theme].label}" has been added to Atlas.`
      : r.decision === "declined"
        ? "No theme added. You can choose one another time in this visit."
        : "";

  return (
    <ExerciseShell
      id="reflection"
      index="Explore / 04"
      title="Guided reflection"
      intro="A fictional scenario. Explore one feeling, or none. Every step is optional."
      skipHref="/atlas"
    >
      <section className="rounded-lg border border-line bg-surface p-5 sm:p-6">
        <p className="font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-ink-soft">
          Sample scenario / fictional
        </p>
        <p className="mt-3 font-display text-xl leading-snug">
          Alex agreed to help a friend move house, even though Alex had been looking forward to a quiet
          weekend.
        </p>
      </section>

      <fieldset className="space-y-3">
        <legend className="font-display text-xl font-medium">Which feeling would you like to look at?</legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {REFLECTION_FEELINGS.map((f) => (
            <OptionButton
              key={f.id}
              pressed={r.feeling === f.id}
              onClick={() => dispatch({ type: "setReflectionFeeling", feeling: f.id })}
            >
              {f.label}
            </OptionButton>
          ))}
        </div>
      </fieldset>

      {r.feeling && (
        <fieldset className="space-y-3">
          <legend className="font-display text-xl font-medium">What other explanation could fit?</legend>
          <p className="text-sm text-ink-soft">&quot;Not sure yet&quot; is a fine answer.</p>
          <div className="grid gap-2">
            {EXPLANATIONS.map((e) => (
              <OptionButton
                key={e.id}
                pressed={r.explanation === e.id}
                onClick={() => dispatch({ type: "setExplanation", explanation: e.id })}
              >
                {e.label}
              </OptionButton>
            ))}
          </div>
        </fieldset>
      )}

      {r.explanation && (
        <section aria-labelledby="theme-title" className="space-y-4 border-t border-line pt-6">
          <h2 id="theme-title" className="font-display text-xl font-medium">
            A sample theme that could fit
          </h2>
          <p className="text-base leading-relaxed">
            &quot;{THEMES[SUGGESTED].label}&quot; is a fictional suggestion for this scenario. It is not a
            finding about you. Source: Alex&apos;s weekend (sample).
          </p>
          <div className="flex flex-wrap gap-3">
            <Button onClick={() => dispatch({ type: "decideTheme", theme: SUGGESTED, decision: "accepted" })}>
              Accept for Atlas
            </Button>
            <Button
              variant="secondary"
              onClick={() => dispatch({ type: "decideTheme", theme: SUGGESTED, decision: "declined" })}
            >
              Decline
            </Button>
          </div>

          <fieldset className="space-y-3 pt-2">
            <legend className="text-sm font-medium">Or choose another sample theme</legend>
            <div className="flex flex-wrap gap-2">
              {EXAMPLE_THEME_IDS.map((id) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={r.decision === "accepted" && r.theme === id}
                  onClick={() => dispatch({ type: "decideTheme", theme: id, decision: "accepted" })}
                  className={`min-h-11 rounded-md border px-4 text-sm transition-colors duration-200 ${
                    r.decision === "accepted" && r.theme === id
                      ? "border-primary bg-primary-soft"
                      : "border-line bg-canvas hover:border-primary/60"
                  }`}
                >
                  {THEMES[id].label}
                </button>
              ))}
            </div>
          </fieldset>

          <p role="status" aria-live="polite" className="min-h-5 text-sm text-ink-soft">
            {decided ? decisionText : ""}
          </p>
        </section>
      )}

      <div className="flex flex-wrap gap-3 pt-2">
        <Link
          href="/atlas"
          onClick={() => {
            if (decided || r.feeling) dispatch({ type: "exercise", id: "reflection", status: "done" });
          }}
          className="inline-flex h-11 items-center rounded-md bg-primary px-5 text-sm font-medium text-on-primary hover:bg-primary/90"
        >
          Continue to Atlas
        </Link>
      </div>
    </ExerciseShell>
  );
}
