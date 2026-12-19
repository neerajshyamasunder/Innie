/**
 * Fictional, curated content for the portfolio prototype. Nothing here
 * describes a real person, and nothing is derived from what a visitor does.
 */

import type { Depth } from "@/lib/engine/flow";

export const WORDS = [
  { id: "anger", label: "Anger" },
  { id: "pride", label: "Pride" },
  { id: "vulnerability", label: "Vulnerability" },
  { id: "joy", label: "Joy" },
  { id: "envy", label: "Envy" },
  { id: "sadness", label: "Sadness" },
  { id: "tenderness", label: "Tenderness" },
  { id: "uncertainty", label: "Uncertainty" },
] as const;

export const DEPTHS: { id: Depth; label: string; time: string }[] = [
  { id: "short", label: "Short", time: "About 2 minutes" },
  { id: "medium", label: "Medium", time: "About 5 minutes" },
  { id: "longer", label: "Longer", time: "About 8 minutes" },
];

export type ExerciseId = "association" | "sorting" | "reflection";

export const EXERCISES: { id: ExerciseId; title: string; summary: string }[] = [
  { id: "association", title: "Visual association", summary: "Notice what an abstract shape brings to mind. Or pick nothing." },
  { id: "sorting", title: "Emotional sorting", summary: "Choose how easy each sample word is to put into words." },
  { id: "reflection", title: "Guided reflection", summary: "Explore a fictional scenario and what might explain it." },
];

/** Plain-language intents, each mapped to one recommended exercise. */
export const INTENTS: { id: string; label: string; exercise: ExerciseId; why: string }[] = [
  {
    id: "happened",
    label: "Something happened",
    exercise: "reflection",
    why: "You want to look at something that happened, so this starts with a fictional scenario.",
  },
  {
    id: "feeling",
    label: "I'm feeling something",
    exercise: "sorting",
    why: "You want to name a feeling, so this starts with words. Guided reflection follows.",
  },
  {
    id: "understand",
    label: "I want to understand myself",
    exercise: "association",
    why: "You want to explore, so this starts with an image and a few options.",
  },
  {
    id: "unsure",
    label: "I don't really know",
    exercise: "association",
    why: "There is no wrong place to start. This one asks the least of you.",
  },
];

export const SAMPLE_ENTRIES = [
  {
    id: "sample-morning",
    date: "12 Dec",
    title: "A slower morning",
    excerpt: "Kept the phone in another room. Felt steadier by lunch.",
  },
  {
    id: "sample-words",
    date: "09 Dec",
    title: "Words I keep using",
    excerpt: "\"Should\" came up often in the notes. Worth a second look.",
  },
  {
    id: "sample-alex",
    date: "Scenario",
    title: "Alex's weekend",
    excerpt: "Alex agreed to help a friend move house, though a quiet weekend had been planned.",
  },
] as const;
export type SampleId = (typeof SAMPLE_ENTRIES)[number]["id"];

export const THEMES = {
  "making-room": { label: "Making room for personal needs", source: "sample-alex" },
  creativity: { label: "Creativity", source: "sample-morning" },
  belonging: { label: "Belonging", source: "sample-words" },
  boundaries: { label: "Boundaries", source: "sample-alex" },
} as const satisfies Record<string, { label: string; source: SampleId }>;
export type ThemeId = keyof typeof THEMES;

/** Example themes shown in Atlas from the start, labelled as samples. */
export const EXAMPLE_THEME_IDS = ["creativity", "belonging", "boundaries"] as const;

export const COMPANION_VARIANTS = [
  { id: "orbit", label: "Orbit", description: "Rings and nodes that turn slowly." },
  { id: "contour", label: "Contour", description: "Soft, uneven outlines layered over each other." },
  { id: "dots", label: "Dot field", description: "A quiet field of small points in rings." },
] as const;
export type CompanionVariant = (typeof COMPANION_VARIANTS)[number]["id"];

export const SYMBOLS = [
  { id: "open-space", label: "Open space", description: "A wider orbit ring." },
  { id: "steady-core", label: "Steady core", description: "A larger core." },
  { id: "layered-edge", label: "Layered edge", description: "An extra outline layer." },
  { id: "scattered-light", label: "Scattered light", description: "More points in the field." },
] as const;
export type SymbolId = (typeof SYMBOLS)[number]["id"];
export const MAX_SYMBOLS = 3;

export const HINTS = {
  observation: "Possible connections appear here. You decide what to keep.",
  accepted: "Your companion can show this. It's optional.",
  completed: "Archive keeps this visit's choices until you leave.",
} as const;
export type HintId = keyof typeof HINTS;

export const DEMO_NOTE = "Portfolio prototype. Sample content only. Nothing is saved after you leave this visit.";

export function labelFor<T extends { id: string; label: string }>(list: readonly T[], id: string): string {
  return list.find((item) => item.id === id)?.label ?? id;
}
