import type { Metadata } from "next";
import { FlowRunner } from "@/components/flow/flow-runner";

export const metadata: Metadata = { title: "Reflection exercise" };

export default function Page() {
  return <FlowRunner exercise="reflection" />;
}
