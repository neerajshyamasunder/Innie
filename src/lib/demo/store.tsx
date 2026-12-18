"use client";

import { createContext, useContext, useMemo, useReducer, type Dispatch, type ReactNode } from "react";
import { EXAMPLE_THEME_IDS, MAX_SYMBOLS, THEMES, type CompanionVariant, type ExerciseId, type HintId, type SymbolId, type ThemeId } from "./content";
import type { ObservationId } from "./observations";
import type { Depth } from "@/lib/engine/flow";

/**
 * Visit state for the prototype. It lives in memory only: no localStorage,
 * no cookies, no server. A refresh, or the reset action, returns it to the
 * initial values.
 */

export type FlowProgress = {
  status: "in-progress" | "done" | "skipped";
  current: string | null;
  stack: string[];
  answers: Record<string, string[]>;
};

export type CompanionEventType = "choice" | "accepted" | "completed" | "symbol" | "quiet";

export type DemoState = {
  intent: string | null;
  depth: Depth;
  flows: Partial<Record<ExerciseId, FlowProgress>>;
  observations: Partial<Record<ObservationId, { status: "later" | "accepted" | "rejected" | "open" }>>;
  atlas: { accepted: ThemeId[]; labels: Partial<Record<ThemeId, string>>; removed: ThemeId[] };
  companion: {
    variant: CompanionVariant;
    history: CompanionVariant[];
    symbols: SymbolId[];
    event: { type: CompanionEventType; count: number };
  };
  hints: Partial<Record<HintId, true>>;
};

export const initialState: DemoState = {
  intent: null,
  depth: "short",
  flows: {},
  observations: {},
  atlas: { accepted: [], labels: {}, removed: [] },
  companion: { variant: "orbit", history: [], symbols: [], event: { type: "quiet", count: 0 } },
  hints: {},
};

export type DemoAction =
  | { type: "setIntent"; intent: string }
  | { type: "setDepth"; depth: Depth }
  | { type: "startFlow"; flow: ExerciseId; start: string }
  | { type: "answer"; flow: ExerciseId; node: string; options: string[] }
  | { type: "advance"; flow: ExerciseId; from: string; to: string | null }
  | { type: "back"; flow: ExerciseId }
  | { type: "skipFlow"; flow: ExerciseId }
  | { type: "restartFlow"; flow: ExerciseId }
  | { type: "observe"; id: ObservationId; theme: ThemeId; status: "later" | "accepted" | "rejected"; label?: string }
  | { type: "removeTheme"; theme: ThemeId }
  | { type: "renameTheme"; theme: ThemeId; label: string }
  | { type: "toggleSymbol"; symbol: SymbolId }
  | { type: "applyCompanion"; variant: CompanionVariant }
  | { type: "undoCompanion" }
  | { type: "dismissHint"; hint: HintId }
  | { type: "reset" };

function withEvent(state: DemoState, type: CompanionEventType): DemoState["companion"] {
  return { ...state.companion, event: { type, count: state.companion.event.count + 1 } };
}

function updateFlow(state: DemoState, flow: ExerciseId, update: (p: FlowProgress) => FlowProgress): DemoState {
  const current = state.flows[flow];
  if (!current) return state;
  return { ...state, flows: { ...state.flows, [flow]: update(current) } };
}

function reducer(state: DemoState, action: DemoAction): DemoState {
  switch (action.type) {
    case "setIntent":
      return { ...state, intent: action.intent };

    case "setDepth":
      return { ...state, depth: action.depth };

    case "startFlow":
      if (state.flows[action.flow]?.status === "in-progress") return state;
      return {
        ...state,
        flows: {
          ...state.flows,
          [action.flow]: { status: "in-progress", current: action.start, stack: [], answers: {} },
        },
      };

    case "answer": {
      const next = updateFlow(state, action.flow, (p) => ({
        ...p,
        answers: { ...p.answers, [action.node]: action.options },
      }));
      return { ...next, companion: withEvent(next, "choice") };
    }

    case "advance": {
      const finished = action.to === null;
      const next = updateFlow(state, action.flow, (p) => ({
        ...p,
        status: finished ? "done" : p.status,
        current: action.to,
        stack: [...p.stack, action.from],
      }));
      return finished ? { ...next, companion: withEvent(next, "completed") } : next;
    }

    case "back":
      return updateFlow(state, action.flow, (p) => {
        if (p.stack.length === 0) return p;
        const previous = p.stack[p.stack.length - 1];
        return { ...p, current: previous, stack: p.stack.slice(0, -1) };
      });

    case "skipFlow":
      return updateFlow(state, action.flow, (p) => (p.status === "done" ? p : { ...p, status: "skipped" }));

    case "restartFlow": {
      const flows = { ...state.flows };
      delete flows[action.flow];
      return { ...state, flows };
    }

    case "observe": {
      const accepted = action.status === "accepted";
      const atlas = { ...state.atlas };
      if (accepted) {
        atlas.accepted = atlas.accepted.includes(action.theme) ? atlas.accepted : [...atlas.accepted, action.theme];
        atlas.removed = atlas.removed.filter((t) => t !== action.theme);
        if (action.label?.trim()) atlas.labels = { ...atlas.labels, [action.theme]: action.label.trim() };
      }
      const next = {
        ...state,
        observations: { ...state.observations, [action.id]: { status: action.status } },
        atlas,
      };
      return { ...next, companion: withEvent(next, accepted ? "accepted" : "quiet") };
    }

    case "removeTheme":
      return state.atlas.removed.includes(action.theme)
        ? state
        : { ...state, atlas: { ...state.atlas, removed: [...state.atlas.removed, action.theme] } };

    case "renameTheme": {
      const label = action.label.trim();
      const labels = { ...state.atlas.labels };
      if (label) labels[action.theme] = label;
      else delete labels[action.theme];
      return { ...state, atlas: { ...state.atlas, labels } };
    }

    case "toggleSymbol": {
      const has = state.companion.symbols.includes(action.symbol);
      if (!has && state.companion.symbols.length >= MAX_SYMBOLS) return state;
      const symbols = has
        ? state.companion.symbols.filter((s) => s !== action.symbol)
        : [...state.companion.symbols, action.symbol];
      const next = { ...state, companion: { ...state.companion, symbols } };
      return { ...next, companion: withEvent(next, "symbol") };
    }

    case "applyCompanion":
      return action.variant === state.companion.variant
        ? state
        : {
            ...state,
            companion: {
              ...state.companion,
              variant: action.variant,
              history: [...state.companion.history, state.companion.variant],
              event: { type: "quiet", count: state.companion.event.count + 1 },
            },
          };

    case "undoCompanion": {
      const previous = state.companion.history[state.companion.history.length - 1];
      if (!previous) return state;
      return {
        ...state,
        companion: {
          ...state.companion,
          variant: previous,
          history: state.companion.history.slice(0, -1),
          event: { type: "quiet", count: state.companion.event.count + 1 },
        },
      };
    }

    case "dismissHint":
      return { ...state, hints: { ...state.hints, [action.hint]: true } };

    case "reset":
      return initialState;
  }
}

type DemoContextValue = { state: DemoState; dispatch: Dispatch<DemoAction> };
const DemoContext = createContext<DemoContextValue | null>(null);

export function DemoProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const value = useMemo(() => ({ state, dispatch }), [state]);
  return <DemoContext value={value}>{children}</DemoContext>;
}

export function useDemo(): DemoContextValue {
  const context = useContext(DemoContext);
  if (!context) throw new Error("useDemo must be used inside DemoProvider");
  return context;
}

export type AtlasTheme = { id: ThemeId; label: string; source: string; example: boolean };

/** Themes Atlas shows: examples plus accepted observations, minus removed ones. */
export function atlasThemes(state: DemoState): AtlasTheme[] {
  const ids = new Set<ThemeId>([...EXAMPLE_THEME_IDS, ...state.atlas.accepted]);
  return [...ids]
    .filter((id) => !state.atlas.removed.includes(id))
    .map((id) => ({
      id,
      label: state.atlas.labels[id] ?? THEMES[id].label,
      source: THEMES[id].source,
      example: (EXAMPLE_THEME_IDS as readonly string[]).includes(id),
    }));
}
