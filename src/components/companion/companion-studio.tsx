"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { OptionButton } from "@/components/ui/option-button";
import { Companion } from "./companion";
import { COMPANION_VARIANTS, labelFor, type CompanionVariant } from "@/lib/demo/content";
import { useDemo } from "@/lib/demo/store";

export function CompanionStudio() {
  const { state, dispatch } = useDemo();
  const [preview, setPreview] = useState<CompanionVariant | null>(null);
  const applied = state.companion.variant;
  const shown = preview ?? applied;

  return (
    <div className="space-y-8">
      <figure className="flex flex-col items-center gap-4 rounded-lg border border-line bg-surface p-6">
        <Companion
          variant={shown}
          size={260}
          label={`Preview: ${labelFor(COMPANION_VARIANTS, shown)} style. Cosmetic only.`}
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
      </fieldset>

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
          Undo last change
        </Button>
      </div>

      <Card>
        <p className="text-sm leading-relaxed text-ink-soft">
          These styles only change how the companion looks. None of them is healthier or more advanced than
          another, and the companion never shrinks or fades if you visit less often.
        </p>
      </Card>
    </div>
  );
}
