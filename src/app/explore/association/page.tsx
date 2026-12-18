import type { Metadata } from "next";
import { AssociationExercise } from "@/components/exercises/association";

export const metadata: Metadata = { title: "Association exercise" };

export default function Page() {
  return <AssociationExercise />;
}
