"use client";

import { Companion } from "@/components/companion/companion";
import { COMPANION_VARIANTS, labelFor } from "@/lib/demo/content";
import { useDemo } from "@/lib/demo/store";

/** The companion as the visitor has shaped it, reacting to the latest interaction event. */
export function LiveCompanion({ size = 220 }: { size?: number }) {
  const { state } = useDemo();
  const { variant, symbols, event } = state.companion;
  return (
    <Companion
      variant={variant}
      symbols={symbols}
      event={event}
      size={size}
      label={`Your companion, in the ${labelFor(COMPANION_VARIANTS, variant)} style. An abstract shape that shows nothing about you.`}
    />
  );
}
