import { cn } from "@/lib/cn";
import type { ButtonHTMLAttributes } from "react";

type Variant = "primary" | "secondary" | "ghost";

const variants: Record<Variant, string> = {
  primary:
    "bg-primary text-on-primary hover:bg-primary/90 disabled:bg-muted disabled:text-ink",
  secondary:
    "border border-primary text-primary hover:bg-primary-soft disabled:border-muted disabled:text-ink-soft",
  ghost: "text-ink hover:bg-surface",
};

export function Button({
  variant = "primary",
  className,
  type = "button",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex h-11 items-center justify-center gap-2 rounded-md px-5 font-sans text-sm font-medium transition-colors duration-200 disabled:cursor-not-allowed",
        variants[variant],
        className,
      )}
      {...props}
    />
  );
}
