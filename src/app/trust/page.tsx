import type { Metadata } from "next";
import { TrustHero } from "@/components/trust-overview/TrustHero";
import { PageScope } from "@/components/trust-overview/PageScope";
import { DiligenceStart } from "@/components/trust-overview/DiligenceStart";
import { AccessPrinciples } from "@/components/trust-overview/AccessPrinciples";
import { ClaimStates } from "@/components/trust-overview/ClaimStates";
import { TrustIndex } from "@/components/trust-overview/TrustIndex";
import { BuyerFAQ } from "@/components/trust-overview/BuyerFAQ";
import { TrustCTA } from "@/components/trust-overview/TrustCTA";

export const metadata: Metadata = {
  title: "Trust Overview",
  description:
    "How Zoiko Sports approaches trust and accountability — the evidence-reviewed scope of our approach to privacy, access, reliability and accessibility. Not a certification, uptime guarantee or audit result.",
};

export default function TrustOverviewPage() {
  return (
    <>
      <TrustHero />
      <PageScope />
      <DiligenceStart />
      <AccessPrinciples />
      <ClaimStates />
      <TrustIndex />
      <BuyerFAQ />
      <TrustCTA />
    </>
  );
}
