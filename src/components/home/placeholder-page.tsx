import { Card } from "@/components/ui/card";
import { MonoLabel } from "@/components/ui/mono-label";
import { SectionHeading } from "@/components/ui/section-heading";

/**
 * Shared shell for destinations that are not built yet. It states what is
 * coming, so the navigation is complete and honest from day one.
 */
export function PlaceholderPage({
  index,
  title,
  intro,
  children,
}: {
  index: string;
  title: string;
  intro: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="pattern-dots min-h-dvh pb-28 sm:pb-12">
      <main id="main" className="mx-auto max-w-3xl space-y-8 px-5 pt-10 sm:px-6 sm:pt-14">
        <div>
          <MonoLabel>{index}</MonoLabel>
          <h1 className="mt-2 font-display text-3xl font-medium tracking-tight sm:text-4xl">{title}</h1>
          <p className="mt-3 max-w-lg text-base leading-relaxed text-ink-soft">{intro}</p>
        </div>
        {children}
        <Card>
          <SectionHeading index="Status" title="Coming soon" />
          <p className="mt-4 text-sm leading-relaxed text-ink-soft">
            This section is part of the foundation. The content and interactions will arrive in later
            releases. Sample data only for now.
          </p>
        </Card>
      </main>
    </div>
  );
}
