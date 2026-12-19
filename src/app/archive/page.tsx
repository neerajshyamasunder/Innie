import type { Metadata } from "next";
import { ArchiveVisit, SampleEntries } from "@/components/archive/archive-view";
import { PageHeader } from "@/components/ui/page-header";

export const metadata: Metadata = { title: "Archive" };

export default function ArchivePage() {
  return (
    <div className="pattern-dots min-h-dvh pb-12">
      <main id="main" className="mx-auto max-w-3xl space-y-10 px-5 pt-10 sm:px-6 sm:pt-14">
        <PageHeader
          index="Archive / 06"
          title="Archive"
          intro="Sample reflections, and this visit's choices. This is not a journal, and nothing is kept after you leave."
        />
        <section aria-labelledby="visit-title" className="space-y-3">
          <h2 id="visit-title" className="sr-only">
            This visit
          </h2>
          <ArchiveVisit />
        </section>
        <section aria-labelledby="samples-title" className="space-y-3">
          <h2 id="samples-title" className="font-display text-xl font-medium">
            Sample reflections
          </h2>
          <SampleEntries />
        </section>
      </main>
    </div>
  );
}
