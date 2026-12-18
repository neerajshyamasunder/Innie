"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useDemo } from "@/lib/demo/store";

/** Clears every choice made in this visit and returns the prototype to its first state. */
export function ResetDemo() {
  const { dispatch } = useDemo();
  const [done, setDone] = useState(false);

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button
        variant="secondary"
        onClick={() => {
          dispatch({ type: "reset" });
          setDone(true);
        }}
      >
        Reset demo
      </Button>
      <p role="status" aria-live="polite" className="text-sm text-ink-soft">
        {done ? "The demo is back to its first state." : ""}
      </p>
    </div>
  );
}
