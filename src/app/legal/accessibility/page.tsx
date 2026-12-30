import type { Metadata } from "next";
import { AccessibilityHero } from "@/components/legal-accessibility/AccessibilityHero";
import { InfoCards } from "@/components/legal-accessibility/InfoCards";
import { ReportBarrierSection } from "@/components/legal-accessibility/ReportBarrierSection";
import { ScopeAndStatus } from "@/components/legal-accessibility/ScopeAndStatus";
import { StatementSections } from "@/components/legal-accessibility/StatementSections";

export const metadata: Metadata = {
  title: "Accessibility Statement",
  description:
    "Zoiko Sports accessibility statement covering scope, evaluation status, target standards, known limitations, accessible alternatives, and barrier reporting.",
};

export default function LegalAccessibilityPage() {
  return (
    <>
      <AccessibilityHero />
      <ScopeAndStatus />
      <StatementSections />
      <ReportBarrierSection />
      <InfoCards />
    </>
  );
}
