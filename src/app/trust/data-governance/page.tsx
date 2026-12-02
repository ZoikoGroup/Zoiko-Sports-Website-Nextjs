import type { Metadata } from "next";
import { GovernanceHero } from "@/components/data-governance/GovernanceHero";
import { PageScope } from "@/components/data-governance/PageScope";
import { PreviewNotContract } from "@/components/data-governance/PreviewNotContract";
import { ExplorePaths } from "@/components/data-governance/ExplorePaths";
import { AccessBoundary } from "@/components/data-governance/AccessBoundary";
import { SharedRecords } from "@/components/data-governance/SharedRecords";
import { ClaimRegister } from "@/components/data-governance/ClaimRegister";
import { LifecycleRequests } from "@/components/data-governance/LifecycleRequests";
import { ScopedQuestion } from "@/components/data-governance/ScopedQuestion";
import { AdjacentRoutes } from "@/components/data-governance/AdjacentRoutes";
import { GovernanceFAQ } from "@/components/data-governance/GovernanceFAQ";
import { GovernanceCTA } from "@/components/data-governance/GovernanceCTA";

export const metadata: Metadata = {
  title: "Data Governance",
  description:
    "A design-stage guide to how Zoiko Sports intends to govern organizational roles, event-specific access, shared operational records and lifecycle questions. Not a live capability, legal notice or certification.",
};

export default function DataGovernancePage() {
  return (
    <>
      <GovernanceHero />
      <PageScope />
      <PreviewNotContract />
      <ExplorePaths />
      <AccessBoundary />
      <SharedRecords />
      <ClaimRegister />
      <LifecycleRequests />
      <ScopedQuestion />
      <AdjacentRoutes />
      <GovernanceFAQ />
      <GovernanceCTA />
    </>
  );
}
