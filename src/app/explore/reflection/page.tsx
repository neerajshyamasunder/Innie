import type { Metadata } from "next";
import { ReflectionExercise } from "@/components/exercises/reflection";

export const metadata: Metadata = { title: "Reflection exercise" };

export default function Page() {
  return <ReflectionExercise />;
}
