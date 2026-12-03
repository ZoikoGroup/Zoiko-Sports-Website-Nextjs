import type { Metadata } from "next";
import { AccessibilityHero } from "@/components/accessibility/AccessibilityHero";
import { PageScope } from "@/components/accessibility/PageScope";
import { SurfaceCoverage } from "@/components/accessibility/SurfaceCoverage";
import { ResultStates } from "@/components/accessibility/ResultStates";
import { AssistiveUse } from "@/components/accessibility/AssistiveUse";
import { KnownLimitations } from "@/components/accessibility/KnownLimitations";
import { ReportBarrier } from "@/components/accessibility/ReportBarrier";
import { CompatibilityEvidence } from "@/components/accessibility/CompatibilityEvidence";
import { NotClearance } from "@/components/accessibility/NotClearance";
import { AdjacentRoutes } from "@/components/accessibility/AdjacentRoutes";
import { AccessibilityFAQ } from "@/components/accessibility/AccessibilityFAQ";
import { AccessibilityCTA } from "@/components/accessibility/AccessibilityCTA";

export const metadata: Metadata = {
  title: "Accessibility",
  description:
    "How Zoiko Sports scopes accessibility across the public website, authenticated product and downloadable material. WCAG 2.2 AA is the design target; any assessed result is published only after independent review and owner approval.",
};

export default function AccessibilityPage() {
  return (
    <>
      <AccessibilityHero />
      <PageScope />
      <SurfaceCoverage />
      <ResultStates />
      <AssistiveUse />
      <KnownLimitations />
      <ReportBarrier />
      <CompatibilityEvidence />
      <NotClearance />
      <AdjacentRoutes />
      <AccessibilityFAQ />
      <AccessibilityCTA />
    </>
  );
}
