"use client";

import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { OptionButton } from "@/components/ui/option-button";
import { DEPTHS, EXERCISES, INTENTS } from "@/lib/demo/content";
import { IntentGlyph, type IntentGlyphId } from "@/components/illustrations";
import { useDemo } from "@/lib/demo/store";

/**
 * Entry point. The visitor names what is on their mind in their own words,
 * and the app recommends one exercise and says why. Nothing is inferred.
 */
export function IntentPicker() {
  const { state, dispatch } = useDemo();
  const intent = INTENTS.find((i) => i.id === state.intent) ?? null;
  const exercise = intent ? EXERCISES.find((e) => e.id === intent.exercise) : null;

  return (
    <section aria-labelledby="intent-title" className="space-y-6">
      <fieldset className="space-y-3">
        <legend id="intent-title" className="font-display text-2xl font-medium leading-snug">
          What&apos;s on your mind?
        </legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {INTENTS.map((i) => (
            <OptionButton key={i.id} pressed={state.intent === i.id} onClick={() => dispatch({ type: "setIntent", intent: i.id })}>
              <span className="flex items-center gap-3">
                <IntentGlyph id={i.id as IntentGlyphId} className="size-14" />
                <span>{i.label}</span>
              </span>
            </OptionButton>
          ))}
        </div>
      </fieldset>

      {intent && exercise && (
        <Card className="space-y-5">
          <div>
            <p className="text-sm text-ink-soft">Start with</p>
            <p className="font-display text-xl font-medium">{exercise.title}</p>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">{intent.why}</p>
          </div>

          <fieldset className="space-y-2">
            <legend className="text-sm font-medium">How deep would you like to go?</legend>
            <div className="grid gap-2 sm:grid-cols-3">
              {DEPTHS.map((d) => (
                <OptionButton key={d.id} pressed={state.depth === d.id} onClick={() => dispatch({ type: "setDepth", depth: d.id })} className="text-sm">
                  <span>
                    {d.label}
                    <span className="block text-xs text-ink-soft">{d.time}</span>
                  </span>
                </OptionButton>
              ))}
            </div>
            <p className="text-xs text-ink-soft">You can change this at any step. Shorter is never less valid.</p>
          </fieldset>

          <div className="flex flex-wrap items-center gap-4">
            <ButtonLink href={`/explore/${exercise.id}`}>Start</ButtonLink>
            <Link href="/explore" className="text-sm font-medium text-primary underline-offset-4 hover:underline">
              Choose a different exercise
            </Link>
          </div>
        </Card>
      )}

      {!intent && (
        <p className="text-sm text-ink-soft">
          Not sure?{" "}
          <Link href="/explore" className="font-medium text-primary underline-offset-4 hover:underline">
            Look at all the exercises
          </Link>
          .
        </p>
      )}
    </section>
  );
}
