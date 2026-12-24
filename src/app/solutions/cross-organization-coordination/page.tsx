import type { Metadata } from "next";
import { AuthorityMatrix } from "@/components/cross-organization-coordination/AuthorityMatrix";
import { ControlBoundaries } from "@/components/cross-organization-coordination/ControlBoundaries";
import { CrossOrgFAQ } from "@/components/cross-organization-coordination/CrossOrgFAQ";
import { CrossOrgHero } from "@/components/cross-organization-coordination/CrossOrgHero";
import { HandoffScenario } from "@/components/cross-organization-coordination/HandoffScenario";
import { ProvenanceAndConflicts } from "@/components/cross-organization-coordination/ProvenanceAndConflicts";
import { ScopedWorkflow } from "@/components/cross-organization-coordination/ScopedWorkflow";
import { TeamAims } from "@/components/cross-organization-coordination/TeamAims";
import { WhoDecides } from "@/components/cross-organization-coordination/WhoDecides";
import { WhyHandoffsFail } from "@/components/cross-organization-coordination/WhyHandoffsFail";

export const metadata: Metadata = {
  title: "Cross-Organization Coordination",
  description:
    "Zoiko Sports is being designed to help organizers, venues and clubs align operational context, responsibilities and decisions while keeping organization boundaries clear.",
};

export default function CrossOrganizationCoordinationPage() {
  return (
    <>
      <CrossOrgHero />
      <WhyHandoffsFail />
      <ScopedWorkflow />
      <WhoDecides />
      <AuthorityMatrix />
      <HandoffScenario />
      <ProvenanceAndConflicts />
      <TeamAims />
      <ControlBoundaries />
      <CrossOrgFAQ />
    </>
  );
}
