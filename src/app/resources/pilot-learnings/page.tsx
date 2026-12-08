import type { Metadata } from "next";
import { AdjacentRoutes } from "@/components/pilot-learnings/AdjacentRoutes";
import { Audiences } from "@/components/pilot-learnings/Audiences";
import { ClaimModel } from "@/components/pilot-learnings/ClaimModel";
import { DetailHierarchy } from "@/components/pilot-learnings/DetailHierarchy";
import { LearningIndex } from "@/components/pilot-learnings/LearningIndex";
import { LearningPrinciples } from "@/components/pilot-learnings/LearningPrinciples";
import { PageScope } from "@/components/pilot-learnings/PageScope";
import { PilotLearningsCTA } from "@/components/pilot-learnings/PilotLearningsCTA";
import { PilotLearningsFAQ } from "@/components/pilot-learnings/PilotLearningsFAQ";
import { PilotLearningsHero } from "@/components/pilot-learnings/PilotLearningsHero";
import { ReleaseModes } from "@/components/pilot-learnings/ReleaseModes";

export const metadata: Metadata = {
  title: "Pilot Learnings",
  description:
    "Aggregated, non-identifying observations from permitted pilot evaluations — shown only once source, rights and method evidence exist. Observations are contextual, not guaranteed results, and never imply general availability.",
};

export default function PilotLearningsPage() {
  return (
    <>
      <PilotLearningsHero />
      <PageScope />
      <Audiences />
      <LearningIndex />
      <DetailHierarchy />
      <ClaimModel />
      <ReleaseModes />
      <LearningPrinciples />
      <AdjacentRoutes />
      <PilotLearningsFAQ />
      <PilotLearningsCTA />
    </>
  );
}
