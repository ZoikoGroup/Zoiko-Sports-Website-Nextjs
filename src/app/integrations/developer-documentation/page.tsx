import type { Metadata } from "next";
import { DevDocsHero } from "@/components/developer-documentation/DevDocsHero";
import { PublicationGate } from "@/components/developer-documentation/PublicationGate";
import { FourRoutes } from "@/components/developer-documentation/FourRoutes";
import { ThreeLayers } from "@/components/developer-documentation/ThreeLayers";
import { SampleTrace } from "@/components/developer-documentation/SampleTrace";
import { ReleaseSteps } from "@/components/developer-documentation/ReleaseSteps";
import { DocSections } from "@/components/developer-documentation/DocSections";
import { PublishingRoles } from "@/components/developer-documentation/PublishingRoles";
import { NeverPublic } from "@/components/developer-documentation/NeverPublic";
import { AccessPricing } from "@/components/developer-documentation/AccessPricing";
import { DevDocsFAQ } from "@/components/developer-documentation/DevDocsFAQ";
import { DevDocsCTA } from "@/components/developer-documentation/DevDocsCTA";

export const metadata: Metadata = {
  title: "Developer Documentation",
  description:
    "Developer documentation for released interfaces only — a publication gate that specifies future API and webhook reference material, not a live developer portal.",
};

export default function DeveloperDocumentationPage() {
  return (
    <>
      <DevDocsHero />
      <PublicationGate />
      <FourRoutes />
      <ThreeLayers />
      <SampleTrace />
      <ReleaseSteps />
      <DocSections />
      <PublishingRoles />
      <NeverPublic />
      <AccessPricing />
      <DevDocsFAQ />
      <DevDocsCTA />
    </>
  );
}
