import type { Metadata } from "next";
import { SortingExercise } from "@/components/exercises/sorting";

export const metadata: Metadata = { title: "Sorting exercise" };

export default function Page() {
  return <SortingExercise />;
}
