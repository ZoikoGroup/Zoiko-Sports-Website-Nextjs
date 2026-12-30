import type { Metadata } from "next";
import { DpaContent } from "@/components/dpa/DpaContent";
import { DpaCtaBanner } from "@/components/dpa/DpaCtaBanner";
import { DpaHero } from "@/components/dpa/DpaHero";

export const metadata: Metadata = {
  title: "Data Processing Addendum",
  description:
    "Applicability guidance, contracting entity structure, schedules A–D status, contract hierarchy, and request intake for the Zoiko Sports Data Processing Addendum.",
};

export default function DpaPage() {
  return (
    <>
      <DpaHero />
      <DpaContent />
      <DpaCtaBanner />
    </>
  );
}
