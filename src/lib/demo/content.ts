/**
 * Fictional sample content for the portfolio prototype. Nothing here describes
 * a real person, and nothing is derived from what a visitor does.
 */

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
export type WordId = (typeof WORDS)[number]["id"];

export const SORT_CHOICES = [
  { id: "easy", label: "Easy to express" },
  { id: "difficult", label: "Difficult to express" },
  { id: "depends", label: "Depends" },
  { id: "skip", label: "Skip" },
] as const;
export type SortChoice = (typeof SORT_CHOICES)[number]["id"];

export const ASSOCIATION_FEELINGS = [
  { id: "possibility", label: "Possibility" },
  { id: "comfort", label: "Comfort" },
  { id: "uncertainty", label: "Uncertainty" },
  { id: "curiosity", label: "Curiosity" },
  { id: "something-else", label: "Something else" },
  { id: "not-sure", label: "Not sure" },
] as const;
export type AssociationFeeling = (typeof ASSOCIATION_FEELINGS)[number]["id"];

export const ASSOCIATION_DETAILS = [
  { id: "shape", label: "The overall shape" },
  { id: "space", label: "The empty space" },
  { id: "contrast", label: "The contrast" },
  { id: "movement", label: "The sense of movement" },
  { id: "unsure", label: "Not sure" },
] as const;
export type AssociationDetail = (typeof ASSOCIATION_DETAILS)[number]["id"];

export const REFLECTION_FEELINGS = [
  { id: "relieved", label: "Relieved to be useful" },
  { id: "tired", label: "Tired, and wanting quiet" },
  { id: "guilty", label: "A little guilty about wanting space" },
  { id: "warm", label: "Warm toward the friend" },
] as const;
export type ReflectionFeeling = (typeof REFLECTION_FEELINGS)[number]["id"];

export const EXPLANATIONS = [
  { id: "both-needs", label: "Alex wanted to help and also needed rest." },
  { id: "friendship", label: "Alex may have been worried about the friendship." },
  { id: "other", label: "Something else, or not sure yet." },
] as const;
export type ExplanationId = (typeof EXPLANATIONS)[number]["id"];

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

/** Themes shown in Atlas from the start, as examples. */
export const EXAMPLE_THEME_IDS = ["creativity", "belonging", "boundaries"] as const;

export const COMPANION_VARIANTS = [
  { id: "orbit", label: "Orbit", description: "Rings and nodes that turn slowly." },
  { id: "contour", label: "Contour", description: "Soft, uneven outlines layered over each other." },
  { id: "dots", label: "Dot field", description: "A quiet field of small points in rings." },
] as const;
export type CompanionVariant = (typeof COMPANION_VARIANTS)[number]["id"];

export const DEMO_NOTE =
  "Portfolio prototype. Sample content only. Nothing is saved after you leave this visit.";

export function labelFor<T extends { id: string; label: string }>(
  list: readonly T[],
  id: string,
): string {
  return list.find((item) => item.id === id)?.label ?? id;
}
