/**
 * Fictional sample data only. None of this describes a real person.
 * Replace with Supabase-backed queries once the database layer exists.
 */

export type SampleEntry = {
  id: string;
  date: string;
  title: string;
  excerpt: string;
};

export type SamplePattern = {
  id: string;
  title: string;
  /** Always confirmed by the person before it appears in Atlas. */
  confirmedOn: string;
  note: string;
};

export const sampleUser = {
  name: "Sample Person",
  greeting: "Good evening",
};

export const sampleCompanion = {
  growth: 0.4,
  qualities: 4,
};

export const todayPrompt = {
  kicker: "Today's prompt",
  question: "What did you notice about your energy this week?",
  skippable: true,
};

export const sampleEntries: SampleEntry[] = [
  {
    id: "e1",
    date: "12 Dec",
    title: "A slower morning",
    excerpt: "Kept the phone in another room. Felt steadier by lunch.",
  },
  {
    id: "e2",
    date: "09 Dec",
    title: "Words I keep using",
    excerpt: "\"Should\" appeared a lot in my notes. Worth a second look.",
  },
];

export const samplePatterns: SamplePattern[] = [
  {
    id: "p1",
    title: "Morning quiet matters",
    confirmedOn: "3 Dec",
    note: "You chose to keep this one. It came from your own reflections.",
  },
  {
    id: "p2",
    title: "Curiosity over certainty",
    confirmedOn: "28 Nov",
    note: "A value you named yourself during an exercise.",
  },
];

export const exercises = [
  {
    id: "x1",
    title: "Sort the feelings",
    summary: "Place a set of feeling words along two simple axes.",
    minutes: 5,
  },
  {
    id: "x2",
    title: "Associations",
    summary: "Notice which words come to mind first, without judging them.",
    minutes: 3,
  },
  {
    id: "x3",
    title: "A small story",
    summary: "Choose a path through a short, fictional scene and reflect on it.",
    minutes: 8,
  },
];
