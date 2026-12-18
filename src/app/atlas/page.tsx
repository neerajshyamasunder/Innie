import type { Metadata } from "next";
import { samplePatterns } from "@/lib/mock/data";
import { PlaceholderPage } from "@/components/home/placeholder-page";
import { Card } from "@/components/ui/card";
import { MonoLabel } from "@/components/ui/mono-label";

export const metadata: Metadata = { title: "Atlas" };

export default function AtlasPage() {
  return (
    <PlaceholderPage
      index="Atlas / 05"
      title="Atlas"
      intro="Only patterns and discoveries you have confirmed appear here. Innie never adds to this list on its own."
    >
      <ul className="space-y-3">
        {samplePatterns.map((pattern) => (
          <li key={pattern.id}>
            <Card>
              <MonoLabel>Confirmed {pattern.confirmedOn}</MonoLabel>
              <p className="mt-2 font-display text-lg font-medium">{pattern.title}</p>
              <p className="mt-1 text-sm text-ink-soft">{pattern.note}</p>
            </Card>
          </li>
        ))}
      </ul>
    </PlaceholderPage>
  );
}
