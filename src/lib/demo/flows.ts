/**
 * Curated flows for the three exercises. Each one is a small graph of nodes.
 * Follow-up questions respond to the option the visitor just picked. Every
 * single-choice node includes a "Not sure" path, so nothing is a dead end.
 */

import type { Flow, Node } from "@/lib/engine/flow";
import { WORDS } from "./content";

const SHAPE_OPTIONS = [
  { id: "possibility", label: "Possibility" },
  { id: "comfort", label: "Comfort" },
  { id: "uncertainty", label: "Uncertainty" },
  { id: "curiosity", label: "Curiosity" },
  { id: "something-else", label: "Something else" },
  { id: "not-sure", label: "Not sure" },
];

const DETAIL_OPTIONS = [
  { id: "shape", label: "The overall shape" },
  { id: "space", label: "The empty space" },
  { id: "contrast", label: "The contrast" },
  { id: "movement", label: "The sense of movement" },
  { id: "unsure", label: "Not sure" },
];

const association: Flow = {
  id: "association",
  start: "shape",
  nodes: {
    shape: {
      id: "shape",
      kind: "visual",
      tier: 1,
      multi: true,
      next: "detail",
      prompt: "What does this bring to mind?",
      help: "Three uneven outlines overlap in deep teal on pale mint. The edges are soft, and no two lines are the same width.",
      options: SHAPE_OPTIONS,
    },
    detail: {
      id: "detail",
      tier: 1,
      next: "echo",
      prompt: "Which detail drew your attention?",
      options: DETAIL_OPTIONS,
    },
    echo: {
      id: "echo",
      tier: 2,
      fallback: "wrap",
      next: "wrap",
      prompt: "Does that still feel right?",
      options: [
        { id: "close", label: "Yes, that's close", next: "wrap" },
        { id: "not-really", label: "Not really", next: "reframe" },
        { id: "not-sure", label: "Not sure", next: "wrap" },
      ],
    },
    reframe: {
      id: "reframe",
      tier: 3,
      fallback: "wrap",
      next: "wrap",
      prompt: "What fits better?",
      options: [
        { id: "quieter", label: "Something quieter" },
        { id: "brighter", label: "Something brighter" },
        { id: "unnamed", label: "Something I can't name yet" },
        { id: "not-sure", label: "Not sure" },
      ],
    },
    wrap: wrapNode("wrap", "Thanks. Nothing here is a finding about you."),
  },
};

const sorting: Flow = {
  id: "sorting",
  start: "w1",
  nodes: {
    ...Object.fromEntries(
      WORDS.map((word, i): [string, Node] => {
        const id = `w${i + 1}`;
        const tier: 1 | 2 | 3 = i < 2 ? 1 : i < 4 ? 2 : 3;
        return [
          id,
          {
            id,
            tier,
            fallback: "sorted",
            next: i + 1 < WORDS.length ? `w${i + 2}` : "sorted",
            prompt: `How easy is it to put "${word.label.toLowerCase()}" into words?`,
            help: "These are sample words, not a psychological test.",
            options: [
              { id: "easy", label: "Easy to express" },
              { id: "difficult", label: "Difficult to express" },
              { id: "depends", label: "Depends" },
              { id: "skip", label: "Skip this word" },
            ],
          },
        ];
      }),
    ),
    sorted: {
      id: "sorted",
      kind: "summary",
      tier: 1,
      next: null,
      prompt: "Here is how your sample words landed.",
      options: [{ id: "finish", label: "Finish", next: null }],
    },
  },
};

const reflection: Flow = {
  id: "reflection",
  start: "feeling",
  nodes: {
    feeling: {
      id: "feeling",
      tier: 1,
      next: "explain",
      prompt: "Which feeling would you like to look at?",
      help: "Alex agreed to help a friend move house, even though Alex had been looking forward to a quiet weekend.",
      options: [
        { id: "relieved", label: "Relieved to be useful", next: "explain" },
        { id: "tired", label: "Tired, and wanting quiet", next: "room" },
        { id: "guilty", label: "A little guilty about wanting space", next: "explain" },
        { id: "warm", label: "Warm toward the friend", next: "explain" },
        { id: "not-sure", label: "Not sure", next: "part" },
      ],
    },
    room: {
      id: "room",
      tier: 2,
      fallback: "explain",
      next: "explain",
      prompt: "What would more room look like?",
      options: [
        { id: "quiet-hour", label: "A quiet hour" },
        { id: "clear-no", label: "A clear 'not this time'" },
        { id: "not-sure", label: "Not sure" },
      ],
    },
    part: {
      id: "part",
      tier: 1,
      next: "explain",
      prompt: "Which part of the scenario would you like to look at?",
      options: [
        { id: "request", label: "The request", next: "explain" },
        { id: "weekend", label: "The weekend", next: "explain" },
        { id: "friendship", label: "The friendship", next: "explain" },
        { id: "not-sure", label: "Not sure", next: "explain" },
      ],
    },
    explain: {
      id: "explain",
      tier: 1,
      next: "reflect",
      prompt: "What other explanation could fit?",
      help: "\"Not sure yet\" is a fine answer.",
      options: [
        { id: "both-needs", label: "Alex wanted to help and also needed rest.", next: "reflect" },
        { id: "friendship", label: "Alex may have been worried about the friendship.", next: "reflect" },
        { id: "other", label: "Something else, or not sure yet.", next: "reflect" },
      ],
    },
    reflect: {
      id: "reflect",
      tier: 2,
      fallback: "wrap",
      next: "deeper",
      prompt: "What feels closest to how this might have felt for Alex?",
      options: [
        { id: "asking", label: "Asking for help, and what it cost" },
        { id: "quiet", label: "Wanting quiet, and not being able to say so" },
        { id: "not-sure", label: "Not sure yet" },
      ],
    },
    deeper: {
      id: "deeper",
      tier: 3,
      fallback: "wrap",
      next: "wrap",
      prompt: "What would Alex most like to keep for themself?",
      options: [
        { id: "time", label: "Time to rest after the favour" },
        { id: "words", label: "Words to say no next time" },
        { id: "not-sure", label: "Not sure yet" },
      ],
    },
    wrap: wrapNode(
      "wrap",
      "If anything here connects to something else, Atlas can show it as a possible connection. You decide what to keep.",
    ),
  },
};

function wrapNode(id: string, prompt: string): Node {
  return { id, tier: 1, next: null, prompt, options: [{ id: "finish", label: "Finish", next: null }] };
}

export const FLOWS: Record<"association" | "sorting" | "reflection", Flow> = {
  association,
  sorting,
  reflection,
};
