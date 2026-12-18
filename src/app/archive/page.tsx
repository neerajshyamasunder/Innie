import type { Metadata } from "next";
import { sampleEntries } from "@/lib/mock/data";
import { PlaceholderPage } from "@/components/home/placeholder-page";
import { Card } from "@/components/ui/card";
import { MonoLabel } from "@/components/ui/mono-label";

export const metadata: Metadata = { title: "Archive" };

export default function ArchivePage() {
  return (
    <PlaceholderPage
      index="Archive / 06"
      title="Archive"
      intro="Your private journal and reflection history. Entries stay yours, and you can delete any of them."
    >
      <ul className="space-y-3">
        {sampleEntries.map((entry) => (
          <li key={entry.id}>
            <Card>
              <MonoLabel>{entry.date}</MonoLabel>
              <p className="mt-2 font-display text-lg font-medium">{entry.title}</p>
              <p className="mt-1 text-sm text-ink-soft">{entry.excerpt}</p>
            </Card>
          </li>
        ))}
      </ul>
    </PlaceholderPage>
  );
}
