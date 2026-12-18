import type { Metadata } from "next";
import { exercises } from "@/lib/mock/data";
import { PlaceholderPage } from "@/components/home/placeholder-page";
import { CardLink } from "@/components/home/section-card-link";
import { MonoLabel } from "@/components/ui/mono-label";

export const metadata: Metadata = { title: "Explore" };

export default function ExplorePage() {
  return (
    <PlaceholderPage
      index="Explore / 04"
      title="Explore"
      intro="Short, optional exercises. Skip any of them, at any time, with no penalty."
    >
      <ul className="grid gap-3 sm:grid-cols-2">
        {exercises.map((exercise) => (
          <li key={exercise.id}>
            <CardLink href="/explore">
              <div className="flex items-center justify-between">
                <MonoLabel>{exercise.minutes} min</MonoLabel>
              </div>
              <p className="mt-2 font-display text-lg font-medium">{exercise.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-ink-soft">{exercise.summary}</p>
            </CardLink>
          </li>
        ))}
      </ul>
    </PlaceholderPage>
  );
}
