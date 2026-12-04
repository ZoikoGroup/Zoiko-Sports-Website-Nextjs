import type { Metadata } from "next";
import { AdjacentRoutes } from "@/components/reliability/AdjacentRoutes";
import { ClaimStates } from "@/components/reliability/ClaimStates";
import { DecisionTracks } from "@/components/reliability/DecisionTracks";
import { HumanAuthority } from "@/components/reliability/HumanAuthority";
import { OperatingDependencies } from "@/components/reliability/OperatingDependencies";
import { PageScope } from "@/components/reliability/PageScope";
import { ReliabilityCTA } from "@/components/reliability/ReliabilityCTA";
import { ReliabilityFAQ } from "@/components/reliability/ReliabilityFAQ";
import { ReliabilityHero } from "@/components/reliability/ReliabilityHero";
import { ReliabilityTerms } from "@/components/reliability/ReliabilityTerms";
import { RequestToAcknowledgment } from "@/components/reliability/RequestToAcknowledgment";
import { WhoItsFor } from "@/components/reliability/WhoItsFor";

export const metadata: Metadata = {
  title: "Reliability",
  description:
    "Verified operating practices and dependencies for coordinated sports event operations. Not an availability guarantee or commercial SLA until named owners approve current evidence.",
};

export default function ReliabilityPage() {
  return (
    <>
      <ReliabilityHero />
      <PageScope />
      <WhoItsFor />
      <ReliabilityTerms />
      <OperatingDependencies />
      <DecisionTracks />
      <RequestToAcknowledgment />
      <ClaimStates />
      <HumanAuthority />
      <AdjacentRoutes />
      <ReliabilityFAQ />
      <ReliabilityCTA />
    </>
  );
}
