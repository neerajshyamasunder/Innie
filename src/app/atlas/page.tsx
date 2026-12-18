import type { Metadata } from "next";
import { AtlasView } from "@/components/atlas/atlas-view";
import { PageHeader } from "@/components/ui/page-header";

export const metadata: Metadata = { title: "Atlas" };

export default function AtlasPage() {
  return (
    <div className="pattern-dots min-h-dvh pb-12">
      <main id="main" className="mx-auto max-w-3xl space-y-8 px-5 pt-10 sm:px-6 sm:pt-14">
        <PageHeader
          index="Atlas / 05"
          title="Atlas"
          intro="A map of sample themes. Nothing appears here unless you choose it, and you can rename or remove any theme."
        />
        <AtlasView />
      </main>
    </div>
  );
}
