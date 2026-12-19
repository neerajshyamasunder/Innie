"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Companion } from "@/components/companion/companion";
import { HintCard } from "@/components/hints/hint-card";
import { Button, ButtonLink } from "@/components/ui/button";
import { MonoLabel } from "@/components/ui/mono-label";
import { OptionButton } from "@/components/ui/option-button";
import { DEPTHS, EXERCISES, WORDS, type ExerciseId } from "@/lib/demo/content";
import { FLOWS } from "@/lib/demo/flows";
import { observationsFor } from "@/lib/demo/observations";
import { ExerciseGlyph } from "@/components/illustrations";
import { useDemo } from "@/lib/demo/store";
import { resolve, startOf, targetFor, type Node } from "@/lib/engine/flow";

/**
 * One runner for every exercise. It shows one question at a time, branches on
 * the visitor's explicit choice, and keeps Back, Skip and Exit in fixed places.
 */
export function FlowRunner({ exercise }: { exercise: ExerciseId }) {
  const { state, dispatch } = useDemo();
  const flow = FLOWS[exercise];
  const depth = state.depth;
  const progress = state.flows[exercise];
  const [wordsOnly, setWordsOnly] = useState(false);

  // Start the flow the first time it is opened.
  const started = Boolean(progress);
  useEffect(() => {
    if (!started) dispatch({ type: "startFlow", flow: exercise, start: startOf(flow, depth) ?? flow.start });
  }, [started, exercise, flow, depth, dispatch]);

  const meta = EXERCISES.find((e) => e.id === exercise);
  const title = meta?.title ?? "Exercise";

  if (!progress) return <div className="min-h-dvh" aria-busy="true" />;

  const shownId = progress.current ? resolve(flow, progress.current, depth) : null;
  const node: Node | null = shownId ? flow.nodes[shownId] : null;
  const finished = progress.status === "done" || !node;
  const selected = node ? (progress.answers[node.id] ?? []) : [];

  const chooseSingle = (optionId: string) => {
    if (!node) return;
    dispatch({ type: "answer", flow: exercise, node: node.id, options: [optionId] });
    dispatch({ type: "advance", flow: exercise, from: node.id, to: targetFor(flow, node.id, optionId, depth) });
  };

  const toggleMulti = (optionId: string) => {
    if (!node) return;
    const exclusive = optionId === "not-sure";
    const next = selected.includes(optionId)
      ? selected.filter((o) => o !== optionId)
      : exclusive
        ? [optionId]
        : [...selected.filter((o) => o !== "not-sure"), optionId];
    dispatch({ type: "answer", flow: exercise, node: node.id, options: next });
  };

  const continueNode = () => {
    if (!node) return;
    dispatch({ type: "advance", flow: exercise, from: node.id, to: targetFor(flow, node.id, null, depth) });
  };

  const skipQuestion = () => {
    if (!node) return;
    dispatch({ type: "advance", flow: exercise, from: node.id, to: targetFor(flow, node.id, null, depth) });
  };

  const back = () => dispatch({ type: "back", flow: exercise });

  return (
    <div className="pattern-dots min-h-dvh pb-28 sm:pb-12">
      <div className="mx-auto max-w-2xl px-5 pt-6 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <MonoLabel>{title}</MonoLabel>
          <DepthPicker />
        </div>

        <main id="main" className="mt-8 space-y-8">
          <div className="flex items-center gap-5">
            <ExerciseGlyph id={exercise} className="size-20 shrink-0 sm:size-24" />
            <h1 className="font-display text-3xl font-medium leading-tight tracking-tight sm:text-4xl">{title}</h1>
          </div>

          {finished ? (
            <Finished exercise={exercise} />
          ) : node ? (
            <div key={node.id} className="space-y-6">
              <MonoLabel>Step {progress.stack.length + 1}</MonoLabel>
              {node.kind === "visual" && (
                <figure className="space-y-4">
                  {!wordsOnly && (
                    <div className="flex justify-center rounded-lg border border-line bg-surface p-6">
                      <Companion variant="contour" seed={7} showCore={false} size={240} label="An abstract shape: three uneven outlines layered over each other, in deep teal on pale mint." />
                    </div>
                  )}
                  <figcaption className="text-sm leading-relaxed text-ink-soft">
                    <span className="font-medium text-ink">Description. </span>
                    {node.help}
                  </figcaption>
                  <button type="button" aria-pressed={wordsOnly} onClick={() => setWordsOnly((v) => !v)} className="rounded-xs text-sm font-medium text-primary underline-offset-4 hover:underline">
                    {wordsOnly ? "Show the image again" : "Use words only"}
                  </button>
                </figure>
              )}

              {node.kind === "summary" ? (
                <SortingSummary answers={progress.answers} />
              ) : (
                <fieldset className="space-y-3">
                  <legend className="font-display text-xl font-medium">{node.prompt}</legend>
                  {node.help && node.kind !== "visual" && <p className="text-sm leading-relaxed text-ink-soft">{node.help}</p>}
                  {node.multi && <p className="text-sm text-ink-soft">Choose any number, or none.</p>}
                  <div className="grid gap-2 sm:grid-cols-2">
                    {node.options.map((option) => {
                      const pressed = selected.includes(option.id);
                      return (
                        <OptionButton
                          key={option.id}
                          pressed={node.multi ? pressed : false}
                          onClick={() => (node.multi ? toggleMulti(option.id) : chooseSingle(option.id))}
                          className={node.options.length === 1 ? "sm:col-span-2" : undefined}
                        >
                          {option.label}
                        </OptionButton>
                      );
                    })}
                  </div>
                  {node.multi && (
                    <div className="pt-2">
                      <Button onClick={continueNode}>Continue</Button>
                    </div>
                  )}
                </fieldset>
              )}
              {node.kind === "summary" && (
                <div className="pt-2">
                  <Button onClick={() => chooseSingle(node.options[0].id)}>{node.options[0].label}</Button>
                </div>
              )}
            </div>
          ) : null}
        </main>

        {!finished && node && (
          <nav aria-label="Exercise steps" className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-6">
            <div className="flex gap-2">
              <Button variant="secondary" className="h-10 px-4 text-sm" onClick={back} disabled={progress.stack.length === 0}>
                Back
              </Button>
              <Button variant="ghost" className="h-10 px-4 text-sm" onClick={skipQuestion}>
                Skip
              </Button>
            </div>
            <Link href="/" className="rounded-xs text-sm font-medium text-ink-soft underline-offset-4 hover:text-ink hover:underline">
              Exit to Home
            </Link>
          </nav>
        )}
      </div>
    </div>
  );
}

function DepthPicker() {
  const { state, dispatch } = useDemo();
  return (
    <fieldset className="flex flex-wrap items-center gap-2">
      <legend className="sr-only">How deep to go</legend>
      {DEPTHS.map((d) => (
        <button
          key={d.id}
          type="button"
          aria-pressed={state.depth === d.id}
          onClick={() => dispatch({ type: "setDepth", depth: d.id })}
          className={`min-h-9 rounded-md border px-3 text-xs transition-colors duration-200 ${
            state.depth === d.id ? "border-primary bg-primary-soft text-ink" : "border-line text-ink-soft hover:border-primary/60"
          }`}
        >
          {d.label} · {d.time.replace("About ", "about ")}
        </button>
      ))}
    </fieldset>
  );
}

function SortingSummary({ answers }: { answers: Record<string, string[]> }) {
  const groups = [
    { id: "easy", label: "Easy to express" },
    { id: "difficult", label: "Difficult to express" },
    { id: "depends", label: "Depends" },
  ];
  return (
    <dl className="grid gap-4 sm:grid-cols-3">
      {groups.map((group) => {
        const words = WORDS.filter((_, i) => answers[`w${i + 1}`]?.[0] === group.id).map((w) => w.label);
        return (
          <div key={group.id} className="rounded-lg border border-line p-4">
            <dt className="text-sm font-medium">{group.label}</dt>
            <dd className="mt-1 text-sm text-ink-soft">{words.length ? words.join(", ") : "None yet"}</dd>
          </div>
        );
      })}
    </dl>
  );
}

/** The same message at every depth. Nothing says "more complete" or "further along". */
function Finished({ exercise }: { exercise: ExerciseId }) {
  const { state } = useDemo();
  const hasObservations = observationsFor(state).some((o) => o.status === "open" || o.status === "later");
  const next = exercise === "sorting" ? { href: "/explore/reflection", label: "Guided reflection" } : null;
  return (
    <div className="space-y-6">
      <p className="font-display text-2xl font-medium leading-snug">That&apos;s enough exploration for today.</p>
      <p className="text-base leading-relaxed text-ink-soft">
        Nothing here is a finding about you. You can look at this visit in Archive, or leave it as it is.
      </p>
      {hasObservations && <HintCard id="observation" />}
      <HintCard id="completed" />
      <nav aria-label="Next steps" className="flex flex-wrap gap-3">
        {next && <ButtonLink href={next.href}>Next: {next.label}</ButtonLink>}
        {hasObservations && (
          <ButtonLink href="/atlas" variant="secondary">
            See possible connections
          </ButtonLink>
        )}
        <ButtonLink href="/" variant="secondary">
          Back to Home
        </ButtonLink>
        <ButtonLink href="/explore" variant="ghost">
          Explore another exercise
        </ButtonLink>
      </nav>
    </div>
  );
}
