import { cn } from "@/lib/cn";
import type { HTMLAttributes } from "react";

/** Technical label in IBM Plex Mono. Used for index numbers and metadata. */
export function MonoLabel({ className, ...props }: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-ink-soft",
        className,
      )}
      {...props}
    />
  );
}
