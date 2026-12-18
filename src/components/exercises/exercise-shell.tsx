"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { MonoLabel } from "@/components/ui/mono-label";
import { useDemo, type ExerciseId } from "@/lib/demo/store";

/**
 * Frame for every exercise. Exit and Skip sit in the same place on every
 * screen, and neither one counts against the visitor.
 */
export function ExerciseShell({
  id,
  index,
  title,
  intro,
  skipHref,
  children,
}: {
  id: ExerciseId;
  index: string;
  title: string;
  intro: string;
  skipHref: string;
  children: ReactNode;
}) {
  const { dispatch } = useDemo();
  const router = useRouter();

  return (
    <div className="pattern-dots min-h-dvh pb-28 sm:pb-12">
      <div className="mx-auto max-w-2xl px-5 pt-6 sm:px-6">
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/explore"
            className="rounded-xs text-sm font-medium text-ink-soft underline-offset-4 hover:text-ink hover:underline"
          >
            Exit to Explore
          </Link>
          <Button
            variant="ghost"
            onClick={() => {
              dispatch({ type: "exercise", id, status: "skipped" });
              router.push(skipHref);
            }}
          >
            Skip this exercise
          </Button>
        </div>

        <main id="main" className="mt-10 space-y-8">
          <div>
            <MonoLabel>{index}</MonoLabel>
            <h1 className="mt-2 font-display text-3xl font-medium leading-tight tracking-tight sm:text-4xl">
              {title}
            </h1>
            <p className="mt-3 max-w-lg text-base leading-relaxed text-ink-soft">{intro}</p>
          </div>
          {children}
        </main>
      </div>
    </div>
  );
}
