import type { Metadata } from "next";
import { SecurityHero } from "@/components/security/SecurityHero";
import { PageScope } from "@/components/security/PageScope";
import { ReviewPaths } from "@/components/security/ReviewPaths";
import { AccessContext } from "@/components/security/AccessContext";
import { DiligenceTopics } from "@/components/security/DiligenceTopics";
import { ClaimRegister } from "@/components/security/ClaimRegister";
import { HumanAuthority } from "@/components/security/HumanAuthority";
import { ScopedQuestion } from "@/components/security/ScopedQuestion";
import { IncidentBoundary } from "@/components/security/IncidentBoundary";
import { SecurityFAQ } from "@/components/security/SecurityFAQ";
import { SecurityCTA } from "@/components/security/SecurityCTA";

export const metadata: Metadata = {
  title: "Security",
  description:
    "How Zoiko Sports approaches security due diligence and where published, evidence-reviewed detail currently stands. Not a certification, audit result or uptime guarantee.",
};

export default function SecurityPage() {
  return (
    <>
      <SecurityHero />
      <PageScope />
      <ReviewPaths />
      <AccessContext />
      <DiligenceTopics />
      <ClaimRegister />
      <HumanAuthority />
      <ScopedQuestion />
      <IncidentBoundary />
      <SecurityFAQ />
      <SecurityCTA />
    </>
  );
}
