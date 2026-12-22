import type { Metadata } from "next";
import { DecisionFlow } from "@/components/decisions-records/DecisionFlow";
import { DecisionsCTA } from "@/components/decisions-records/DecisionsCTA";
import { DecisionsFAQ } from "@/components/decisions-records/DecisionsFAQ";
import { DecisionsHero } from "@/components/decisions-records/DecisionsHero";
import { DecisionVsAcknowledgment } from "@/components/decisions-records/DecisionVsAcknowledgment";
import { GovernanceLimits } from "@/components/decisions-records/GovernanceLimits";
import { RecordBehindDecision } from "@/components/decisions-records/RecordBehindDecision";

export const metadata: Metadata = {
  title: "Decisions & Records",
  description:
    "Zoiko Sports is being designed to connect event coordination with the information and responsibilities behind changes.",
};

export default function DecisionsRecordsPage() {
  return (
    <>
      <DecisionsHero />
      <DecisionFlow />
      <RecordBehindDecision />
      <DecisionVsAcknowledgment />
      <GovernanceLimits />
      <DecisionsFAQ />
      <DecisionsCTA />
    </>
  );
}
