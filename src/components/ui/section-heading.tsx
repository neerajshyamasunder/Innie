import type { ReactNode } from "react";
import { MonoLabel } from "./mono-label";

/** Numbered section header: a mono index, a display title and optional aside. */
export function SectionHeading({
  index,
  title,
  aside,
}: {
  index: string;
  title: string;
  aside?: ReactNode;
}) {
  return (
    <header className="flex flex-wrap items-end justify-between gap-3 border-b border-line pb-3">
      <div>
        <MonoLabel>{index}</MonoLabel>
        <h2 className="mt-1 font-display text-xl font-medium tracking-tight">{title}</h2>
      </div>
      {aside}
    </header>
  );
}
