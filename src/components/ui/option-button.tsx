"use client";

import { Check } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * A selectable option. The selected state uses a check icon and a border,
 * not colour alone. Uses aria-pressed so screen readers announce the state.
 */
export function OptionButton({
  pressed,
  onClick,
  disabled,
  children,
  className,
}: {
  pressed: boolean;
  onClick: () => void;
  disabled?: boolean;
  children: ReactNode;
  className?: string;
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        "flex min-h-11 w-full items-center justify-between gap-3 rounded-md border px-4 py-3 text-left text-base transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-50",
        pressed ? "border-primary bg-primary-soft text-ink" : "border-line bg-canvas text-ink hover:border-primary/60",
        className,
      )}
    >
      <span>{children}</span>
      {pressed ? (
        <Check aria-hidden="true" className="size-5 shrink-0 text-primary" strokeWidth={2} />
      ) : (
        <span aria-hidden="true" className="size-4 shrink-0 rounded-full border border-muted" />
      )}
    </button>
  );
}
