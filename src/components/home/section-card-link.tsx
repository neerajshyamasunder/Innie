import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** A whole-card link with a clear focus ring. Keeps the card the tap target. */
export function CardLink({
  href,
  children,
  className,
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group block rounded-lg border border-line bg-canvas p-5 transition-colors duration-200 hover:border-primary hover:bg-surface",
        className,
      )}
    >
      {children}
    </Link>
  );
}
