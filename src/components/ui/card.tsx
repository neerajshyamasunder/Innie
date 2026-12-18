import { cn } from "@/lib/cn";
import type { HTMLAttributes } from "react";

/** Thin-bordered surface. The only container style used across the app. */
export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("rounded-lg border border-line bg-surface p-5 sm:p-6", className)}
      {...props}
    />
  );
}
