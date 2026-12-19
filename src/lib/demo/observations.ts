/**
 * Simulated observations. A fixed rule table maps the visitor's explicit
 * reflection choices to a sample theme. This is a rule, not AI, and it is
 * never a finding about the visitor. Visual associations and sorting never
 * feed this table.
 */

import { THEMES, type ThemeId } from "./content";
import { FLOWS } from "./flows";
import type { DemoState } from "./store";

export type ObservationId = "obs-making-room" | "obs-belonging";

type Answers = { feeling?: string; explain?: string };

const RULES: {
  id: ObservationId;
  theme: ThemeId;
  when: (a: Answers) => boolean;
}[] = [
  {
    id: "obs-making-room",
    theme: "making-room",
    when: (a) => a.explain === "both-needs" && ["tired", "relieved", "guilty"].includes(a.feeling ?? ""),
  },
  {
    id: "obs-belonging",
    theme: "belonging",
    when: (a) => a.explain === "friendship",
  },
];

function optionLabel(nodeId: "feeling" | "explain", optionId: string | undefined): string {
  if (!optionId) return "";
  const node = FLOWS.reflection.nodes[nodeId];
  return node.options.find((o) => o.id === optionId)?.label ?? optionId;
}

export type Observation = {
  id: ObservationId;
  theme: ThemeId;
  text: string;
  sources: string[];
  status: "open" | "later" | "accepted" | "rejected";
};

/** Observations the visit's reflection choices support, with their current status. */
export function observationsFor(state: DemoState): Observation[] {
  const answers: Answers = {
    feeling: state.flows.reflection?.answers.feeling?.[0],
    explain: state.flows.reflection?.answers.explain?.[0],
  };

  return RULES.filter((rule) => rule.when(answers)).map((rule) => ({
    id: rule.id,
    theme: rule.theme,
    text: `A sample theme that might fit: ${THEMES[rule.theme].label}.`,
    sources: [
      `Guided reflection: you chose "${optionLabel("feeling", answers.feeling)}"`,
      `Guided reflection: you chose "${optionLabel("explain", answers.explain)}"`,
    ],
    status: state.observations[rule.id]?.status ?? "open",
  }));
}
