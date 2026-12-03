import type { Metadata } from "next";
import { AdjacentRoutes } from "@/components/business-continuity/AdjacentRoutes";
import { AssuranceEvidence } from "@/components/business-continuity/AssuranceEvidence";
import { AudienceScope } from "@/components/business-continuity/AudienceScope";
import { ContinuityCTA } from "@/components/business-continuity/ContinuityCTA";
import { ContinuityFAQ } from "@/components/business-continuity/ContinuityFAQ";
import { ContinuityHero } from "@/components/business-continuity/ContinuityHero";
import { DecisionTracks } from "@/components/business-continuity/DecisionTracks";
import { HumanAuthority } from "@/components/business-continuity/HumanAuthority";
import { InterruptionCategories } from "@/components/business-continuity/InterruptionCategories";
import { PageScope } from "@/components/business-continuity/PageScope";
import { ResponseSequence } from "@/components/business-continuity/ResponseSequence";

export const metadata: Metadata = {
  title: "Business Continuity",
  description:
    "How Zoiko Sports organizes business continuity responsibilities across service continuity, venue/event operations and technical disaster recovery. Not a disaster-recovery guarantee, tested certification or uptime commitment until named owners approve current evidence.",
};

export default function BusinessContinuityPage() {
  return (
    <>
      <ContinuityHero />
      <PageScope />
      <AudienceScope />
      <DecisionTracks />
      <InterruptionCategories />
      <ResponseSequence />
      <AssuranceEvidence />
      <HumanAuthority />
      <AdjacentRoutes />
      <ContinuityFAQ />
      <ContinuityCTA />
    </>
  );
}
