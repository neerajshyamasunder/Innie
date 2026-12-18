import type { Metadata } from "next";
import { ExploreList } from "@/components/explore/explore-list";
import { PageHeader } from "@/components/ui/page-header";

export const metadata: Metadata = { title: "Explore" };

export default function ExplorePage() {
  return (
    <div className="pattern-dots min-h-dvh pb-12">
      <main id="main" className="mx-auto max-w-3xl space-y-8 px-5 pt-10 sm:px-6 sm:pt-14">
        <PageHeader
          index="Explore / 00"
          title="Explore"
          intro="Choose any exercise. Every one is optional, and you can leave at any step."
        />
        <ExploreList />
      </main>
    </div>
  );
}
