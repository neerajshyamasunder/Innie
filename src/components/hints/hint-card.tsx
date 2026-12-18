"use client";

import { Button } from "@/components/ui/button";
import { HINTS, type HintId } from "@/lib/demo/content";
import { useDemo } from "@/lib/demo/store";

/** A one-line tip, shown the first time a feature becomes relevant. Dismissed once, it stays dismissed. */
export function HintCard({ id }: { id: HintId }) {
  const { state, dispatch } = useDemo();
  if (state.hints[id]) return null;
  return (
    <aside aria-label="Tip" className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-line bg-surface px-4 py-3">
      <p className="text-sm leading-relaxed">{HINTS[id]}</p>
      <Button variant="ghost" className="h-9 px-3 text-sm" onClick={() => dispatch({ type: "dismissHint", hint: id })}>
        Got it
      </Button>
    </aside>
  );
}
