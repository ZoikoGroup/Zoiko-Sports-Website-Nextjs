import type { Metadata } from "next";
import { PrivacyHero } from "@/components/privacy/PrivacyHero";
import { PageScope } from "@/components/privacy/PageScope";
import { GuideNotNotice } from "@/components/privacy/GuideNotNotice";
import { ReviewPaths } from "@/components/privacy/ReviewPaths";
import { AccessBoundary } from "@/components/privacy/AccessBoundary";
import { ClaimRegister } from "@/components/privacy/ClaimRegister";
import { RightsPreferences } from "@/components/privacy/RightsPreferences";
import { ScopedQuestion } from "@/components/privacy/ScopedQuestion";
import { AdjacentRoutes } from "@/components/privacy/AdjacentRoutes";
import { PrivacyFAQ } from "@/components/privacy/PrivacyFAQ";
import { PrivacyCTA } from "@/components/privacy/PrivacyCTA";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "A plain-language guide to how Zoiko Sports approaches privacy questions. Not the binding Privacy Policy, and silent on retention, hosting or transfer detail where evidence is not yet approved.",
};

export default function PrivacyPage() {
  return (
    <>
      <PrivacyHero />
      <PageScope />
      <GuideNotNotice />
      <ReviewPaths />
      <AccessBoundary />
      <ClaimRegister />
      <RightsPreferences />
      <ScopedQuestion />
      <AdjacentRoutes />
      <PrivacyFAQ />
      <PrivacyCTA />
    </>
  );
}
