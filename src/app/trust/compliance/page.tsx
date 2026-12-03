import type { Metadata } from "next";
import { ComplianceHero } from "@/components/compliance/ComplianceHero";
import { PageScope } from "@/components/compliance/PageScope";
import { ClaimStates } from "@/components/compliance/ClaimStates";
import { AttestationDirectory } from "@/components/compliance/AttestationDirectory";
import { NotClearance } from "@/components/compliance/NotClearance";
import { DiscussRequirements } from "@/components/compliance/DiscussRequirements";
import { AdjacentRoutes } from "@/components/compliance/AdjacentRoutes";
import { ComplianceFAQ } from "@/components/compliance/ComplianceFAQ";
import { ComplianceCTA } from "@/components/compliance/ComplianceCTA";

export const metadata: Metadata = {
  title: "Compliance",
  description:
    "An evidence-gated claim register for Zoiko Sports compliance information. A framework or attestation is named only once it is independently evidenced, scoped, owned and dated — this page is not a certification, legal warranty or audit result.",
};

export default function CompliancePage() {
  return (
    <>
      <ComplianceHero />
      <PageScope />
      <ClaimStates />
      <AttestationDirectory />
      <NotClearance />
      <DiscussRequirements />
      <AdjacentRoutes />
      <ComplianceFAQ />
      <ComplianceCTA />
    </>
  );
}
