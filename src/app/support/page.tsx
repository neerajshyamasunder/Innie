import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MonoLabel } from "@/components/ui/mono-label";
import { PageHeader } from "@/components/ui/page-header";
import { HorizonBand } from "@/components/illustrations";

export const metadata: Metadata = { title: "Support" };

export default function SupportPage() {
  return (
    <div className="pattern-dots min-h-dvh pb-12">
      <main id="main" className="mx-auto max-w-3xl space-y-8 px-5 pt-10 sm:px-6 sm:pt-14">
        <PageHeader
          index="Support"
          title="If you need support"
          intro="Innie is a portfolio prototype. It is not therapy, it does not detect crises, and it cannot check on you."
        />

        <HorizonBand />

        <Card className="space-y-4">
          <MonoLabel>Canada</MonoLabel>
          <p className="text-base leading-relaxed">
            If you are thinking about harming yourself or ending your life, call or text{" "}
            <strong className="font-medium">988</strong> (Suicide Crisis Helpline), at any time.
          </p>
          <p className="text-base leading-relaxed">
            If you are in immediate danger, call <strong className="font-medium">911</strong>.
          </p>
        </Card>

        <Card className="space-y-3">
          <MonoLabel>Elsewhere</MonoLabel>
          <p className="text-base leading-relaxed">
            Contact your local emergency number, or a crisis line in your country.
          </p>
        </Card>

        <p className="text-sm leading-relaxed text-ink-soft">
          You can leave any exercise at any time, and no further reflection is required today.
        </p>

        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/">Back to Home</ButtonLink>
        </div>
      </main>
    </div>
  );
}
