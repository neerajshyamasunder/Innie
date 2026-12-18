import { MonoLabel } from "./mono-label";

/** Index label, display title and a short plain-language intro for a screen. */
export function PageHeader({
  index,
  title,
  intro,
}: {
  index: string;
  title: string;
  intro?: string;
}) {
  return (
    <header>
      <MonoLabel>{index}</MonoLabel>
      <h1 className="mt-2 font-display text-3xl font-medium leading-tight tracking-tight sm:text-4xl">
        {title}
      </h1>
      {intro && <p className="mt-3 max-w-lg text-base leading-relaxed text-ink-soft">{intro}</p>}
    </header>
  );
}
