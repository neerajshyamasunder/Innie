"use client";

import { Companion } from "@/components/companion/companion";
import { COMPANION_VARIANTS, labelFor } from "@/lib/demo/content";
import { useDemo } from "@/lib/demo/store";

/** The companion as the visitor last applied it. */
export function LiveCompanion({ size = 220 }: { size?: number }) {
  const { state } = useDemo();
  const variant = state.companion.variant;
  return (
    <Companion
      variant={variant}
      size={size}
      label={`Your companion, in the ${labelFor(COMPANION_VARIANTS, variant)} style. It is an abstract shape and shows nothing about you.`}
    />
  );
}
