"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { OptionButton } from "@/components/ui/option-button";
import { HintCard } from "@/components/hints/hint-card";
import { Companion } from "./companion";
import { COMPANION_VARIANTS, MAX_SYMBOLS, SYMBOLS, labelFor, type CompanionVariant } from "@/lib/demo/content";
import { useDemo } from "@/lib/demo/store";

export function CompanionStudio() {
  const { state, dispatch } = useDemo();
  const [preview, setPreview] = useState<CompanionVariant | null>(null);
  const applied = state.companion.variant;
  const shown = preview ?? applied;
  const { symbols, event } = state.companion;
  const atMax = symbols.length >= MAX_SYMBOLS;

  return (
    <div className="space-y-10">
      {state.atlas.accepted.length > 0 && <HintCard id="accepted" />}

      <figure className="flex flex-col items-center gap-4 rounded-lg border border-line bg-surface p-6">
        <Companion
          variant={shown}
          symbols={preview ? [] : symbols}
          event={preview ? undefined : event}
          size={260}
          label={`${preview ? "Preview" : "Your companion"}: ${labelFor(COMPANION_VARIANTS, shown)} style. Cosmetic only.`}
        />
        <figcaption className="text-center text-sm text-ink-soft">
          {preview ? "Previewing" : "Applied"}: {labelFor(COMPANION_VARIANTS, shown)}
        </figcaption>
      </figure>

      <fieldset className="space-y-3">
        <legend className="font-display text-xl font-medium">Choose a style</legend>
        <div className="grid gap-2">
          {COMPANION_VARIANTS.map((v) => (
            <OptionButton key={v.id} pressed={shown === v.id} onClick={() => setPreview(v.id === applied ? null : v.id)}>
              <span className="block font-medium">{v.label}</span>
              <span className="block text-sm text-ink-soft">{v.description}</span>
            </OptionButton>
          ))}
        </div>
        <div className="flex flex-wrap gap-3">
          <Button
            onClick={() => {
              if (preview) dispatch({ type: "applyCompanion", variant: preview });
              setPreview(null);
            }}
            disabled={!preview}
          >
            Apply this style
          </Button>
          <Button variant="secondary" onClick={() => setPreview(null)} disabled={!preview}>
            Cancel preview
          </Button>
          <Button
            variant="ghost"
            onClick={() => {
              dispatch({ type: "undoCompanion" });
              setPreview(null);
            }}
            disabled={state.companion.history.length === 0}
          >
            Undo last style
          </Button>
        </div>
      </fieldset>

      <fieldset className="space-y-3">
        <legend className="font-display text-xl font-medium">Add symbols you choose</legend>
        <p className="text-sm text-ink-soft">Up to {MAX_SYMBOLS}. Each one is a cosmetic element with a plain name. Remove any of them at any time.</p>
        <div className="grid gap-2 sm:grid-cols-2">
          {SYMBOLS.map((s) => {
            const on = symbols.includes(s.id);
            return (
              <OptionButton key={s.id} pressed={on} disabled={!on && atMax} onClick={() => dispatch({ type: "toggleSymbol", symbol: s.id })}>
                <span className="block font-medium">{s.label}</span>
                <span className="block text-sm text-ink-soft">{s.description}</span>
              </OptionButton>
            );
          })}
        </div>
      </fieldset>

      <Card>
        <p className="text-sm leading-relaxed text-ink-soft">
          These choices only change how the companion looks. None is healthier or more advanced than another, and the
          companion never shrinks or fades if you visit less often.
        </p>
      </Card>
    </div>
  );
}
