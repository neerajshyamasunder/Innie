import type { Metadata } from "next";
import { CompanionStudio } from "@/components/companion/companion-studio";
import { PageHeader } from "@/components/ui/page-header";

export const metadata: Metadata = { title: "Companion" };

export default function CompanionPage() {
  return (
    <div className="pattern-dots min-h-dvh pb-12">
      <main id="main" className="mx-auto max-w-3xl space-y-8 px-5 pt-10 sm:px-6 sm:pt-14">
        <PageHeader
          index="Companion / 05b"
          title="Choose a style"
          intro="Preview a style, then apply it or cancel. Every change can be undone."
        />
        <CompanionStudio />
      </main>
    </div>
  );
}
