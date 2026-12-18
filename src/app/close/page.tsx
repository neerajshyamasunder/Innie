import type { Metadata } from "next";
import { CloseSummary } from "@/components/close/close-summary";
import { PageHeader } from "@/components/ui/page-header";

export const metadata: Metadata = { title: "Close" };

export default function ClosePage() {
  return (
    <div className="pattern-dots min-h-dvh pb-12">
      <main id="main" className="mx-auto max-w-3xl space-y-8 px-5 pt-10 sm:px-6 sm:pt-14">
        <PageHeader index="Close / 06" title="Your visit" />
        <CloseSummary />
      </main>
    </div>
  );
}
