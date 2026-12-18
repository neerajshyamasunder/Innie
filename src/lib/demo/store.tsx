"use client";

import {
  createContext,
  useContext,
  useMemo,
  useReducer,
  type Dispatch,
  type ReactNode,
} from "react";
import {
  EXAMPLE_THEME_IDS,
  THEMES,
  type AssociationDetail,
  type AssociationFeeling,
  type CompanionVariant,
  type ExplanationId,
  type ReflectionFeeling,
  type SampleId,
  type SortChoice,
  type ThemeId,
  type WordId,
} from "./content";

/**
 * Visit state for the prototype. It lives in memory only: no localStorage,
 * no cookies, no server. A refresh, or the reset action, returns it to
 * the initial values.
 */

export type ExerciseId = "association" | "sorting" | "reflection";
export type ExerciseStatus = "done" | "skipped";
export type ThemeDecision = "accepted" | "declined";

export type DemoState = {
  exercises: Partial<Record<ExerciseId, ExerciseStatus>>;
  association: { feelings: AssociationFeeling[]; detail: AssociationDetail | null };
  sorting: {
    placements: Partial<Record<WordId, SortChoice>>;
    history: { word: WordId; previous: SortChoice | undefined }[];
  };
  reflection: {
    feeling: ReflectionFeeling | null;
    explanation: ExplanationId | null;
    theme: ThemeId;
    decision: ThemeDecision | null;
  };
  atlas: { labels: Partial<Record<ThemeId, string>>; removed: ThemeId[] };
  companion: { variant: CompanionVariant; history: CompanionVariant[] };
};

export const initialState: DemoState = {
  exercises: {},
  association: { feelings: [], detail: null },
  sorting: { placements: {}, history: [] },
  reflection: { feeling: null, explanation: null, theme: "making-room", decision: null },
  atlas: { labels: {}, removed: [] },
  companion: { variant: "orbit", history: [] },
};

export type DemoAction =
  | { type: "exercise"; id: ExerciseId; status: ExerciseStatus }
  | { type: "toggleFeeling"; feeling: AssociationFeeling }
  | { type: "setDetail"; detail: AssociationDetail }
  | { type: "sort"; word: WordId; choice: SortChoice }
  | { type: "undoSort" }
  | { type: "setReflectionFeeling"; feeling: ReflectionFeeling }
  | { type: "setExplanation"; explanation: ExplanationId }
  | { type: "decideTheme"; theme: ThemeId; decision: ThemeDecision }
  | { type: "renameTheme"; theme: ThemeId; label: string }
  | { type: "removeTheme"; theme: ThemeId }
  | { type: "applyCompanion"; variant: CompanionVariant }
  | { type: "undoCompanion" }
  | { type: "reset" };

function reducer(state: DemoState, action: DemoAction): DemoState {
  switch (action.type) {
    case "exercise":
      return { ...state, exercises: { ...state.exercises, [action.id]: action.status } };

    case "toggleFeeling": {
      const has = state.association.feelings.includes(action.feeling);
      const feelings = has
        ? state.association.feelings.filter((f) => f !== action.feeling)
        : [...state.association.feelings, action.feeling];
      return { ...state, association: { ...state.association, feelings } };
    }

    case "setDetail":
      return { ...state, association: { ...state.association, detail: action.detail } };

    case "sort":
      return {
        ...state,
        sorting: {
          placements: { ...state.sorting.placements, [action.word]: action.choice },
          history: [
            ...state.sorting.history,
            { word: action.word, previous: state.sorting.placements[action.word] },
          ],
        },
      };

    case "undoSort": {
      const last = state.sorting.history[state.sorting.history.length - 1];
      if (!last) return state;
      const placements = { ...state.sorting.placements };
      if (last.previous === undefined) delete placements[last.word];
      else placements[last.word] = last.previous;
      return { ...state, sorting: { placements, history: state.sorting.history.slice(0, -1) } };
    }

    case "setReflectionFeeling":
      return { ...state, reflection: { ...state.reflection, feeling: action.feeling } };

    case "setExplanation":
      return { ...state, reflection: { ...state.reflection, explanation: action.explanation } };

    case "decideTheme":
      return {
        ...state,
        reflection: { ...state.reflection, theme: action.theme, decision: action.decision },
        atlas: {
          ...state.atlas,
          removed:
            action.decision === "accepted"
              ? state.atlas.removed.filter((t) => t !== action.theme)
              : state.atlas.removed,
        },
      };

    case "renameTheme": {
      const label = action.label.trim();
      const labels = { ...state.atlas.labels };
      if (label) labels[action.theme] = label;
      else delete labels[action.theme];
      return { ...state, atlas: { ...state.atlas, labels } };
    }

    case "removeTheme":
      return state.atlas.removed.includes(action.theme)
        ? state
        : { ...state, atlas: { ...state.atlas, removed: [...state.atlas.removed, action.theme] } };

    case "applyCompanion":
      return action.variant === state.companion.variant
        ? state
        : {
            ...state,
            companion: {
              variant: action.variant,
              history: [...state.companion.history, state.companion.variant],
            },
          };

    case "undoCompanion": {
      const previous = state.companion.history[state.companion.history.length - 1];
      if (!previous) return state;
      return {
        ...state,
        companion: { variant: previous, history: state.companion.history.slice(0, -1) },
      };
    }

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

export type AtlasTheme = { id: ThemeId; label: string; source: SampleId };

/** The themes Atlas shows right now: examples plus an accepted choice, minus removed ones. */
export function atlasThemes(state: DemoState): AtlasTheme[] {
  const ids = new Set<ThemeId>(EXAMPLE_THEME_IDS);
  if (state.reflection.decision === "accepted") ids.add(state.reflection.theme);
  return [...ids]
    .filter((id) => !state.atlas.removed.includes(id))
    .map((id) => ({
      id,
      label: state.atlas.labels[id] ?? THEMES[id].label,
      source: THEMES[id].source,
    }));
}
