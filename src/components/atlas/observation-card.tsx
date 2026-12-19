"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MonoLabel } from "@/components/ui/mono-label";
import { THEMES } from "@/lib/demo/content";
import type { Observation } from "@/lib/demo/observations";
import { useDemo } from "@/lib/demo/store";

/**
 * A simulated observation. It is labelled as simulated, shows its source on
 * request, and waits for the visitor to decide. It never enters Atlas unless
 * the visitor accepts or modifies it.
 */
export function ObservationCard({ obs }: { obs: Observation }) {
  const { dispatch } = useDemo();
  const [showSource, setShowSource] = useState(false);
  const [modifying, setModifying] = useState(false);
  const [draft, setDraft] = useState<string>(THEMES[obs.theme].label);

  return (
    <Card className="space-y-4">
      <MonoLabel>Simulated observation · fixed rule, not AI, not a finding</MonoLabel>
      <p className="font-display text-lg font-medium leading-snug">{obs.text}</p>
      {obs.status === "later" && <p className="text-xs text-ink-soft">Kept for later in this visit.</p>}

      {showSource && (
        <div className="rounded-md border border-line p-4">
          <p className="text-sm font-medium">Based on these choices:</p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-ink-soft">
            {obs.sources.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      )}

      {modifying && (
        <form
          className="flex flex-wrap gap-2"
          onSubmit={(event) => {
            event.preventDefault();
            dispatch({ type: "observe", id: obs.id, theme: obs.theme, status: "accepted", label: draft });
          }}
        >
          <label htmlFor={`mod-${obs.id}`} className="sr-only">
            Wording for this theme
          </label>
          <input
            id={`mod-${obs.id}`}
            value={draft}
            maxLength={60}
            onChange={(event) => setDraft(event.target.value)}
            className="h-11 min-w-0 flex-1 rounded-md border border-muted bg-canvas px-3 text-base text-ink"
          />
          <Button type="submit">Save and accept</Button>
        </form>
      )}

      <div className="flex flex-wrap gap-2">
        <Button onClick={() => dispatch({ type: "observe", id: obs.id, theme: obs.theme, status: "accepted" })}>Accept</Button>
        <Button variant="secondary" aria-expanded={modifying} onClick={() => setModifying((v) => !v)}>
          Modify
        </Button>
        <Button variant="secondary" aria-expanded={showSource} onClick={() => setShowSource((v) => !v)}>
          See the source
        </Button>
        {obs.status !== "later" && (
          <Button variant="ghost" onClick={() => dispatch({ type: "observe", id: obs.id, theme: obs.theme, status: "later" })}>
            Later
          </Button>
        )}
        <Button variant="ghost" onClick={() => dispatch({ type: "observe", id: obs.id, theme: obs.theme, status: "rejected" })}>
          Not me
        </Button>
      </div>
    </Card>
  );
}
