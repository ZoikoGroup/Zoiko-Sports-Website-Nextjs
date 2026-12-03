import type { Metadata } from "next";
import { TechnologyHero } from "@/components/responsible-technology/TechnologyHero";
import { PageScope } from "@/components/responsible-technology/PageScope";
import { PreviewNotContract } from "@/components/responsible-technology/PreviewNotContract";
import { ExplorePaths } from "@/components/responsible-technology/ExplorePaths";
import { AuthorityBoundary } from "@/components/responsible-technology/AuthorityBoundary";
import { TechnologyCategories } from "@/components/responsible-technology/TechnologyCategories";
import { Exclusions } from "@/components/responsible-technology/Exclusions";
import { OperatingModes } from "@/components/responsible-technology/OperatingModes";
import { OversightRequests } from "@/components/responsible-technology/OversightRequests";
import { ScopedQuestion } from "@/components/responsible-technology/ScopedQuestion";
import { AdjacentRoutes } from "@/components/responsible-technology/AdjacentRoutes";
import { TechnologyFAQ } from "@/components/responsible-technology/TechnologyFAQ";
import { TechnologyCTA } from "@/components/responsible-technology/TechnologyCTA";

export const metadata: Metadata = {
  title: "Responsible Technology",
  description:
    "A design-stage guide to how Zoiko Sports intends to govern any future AI or automated-decision functionality — its scope, its limits and the human authority it can never replace. Not a released capability, legal notice or certification.",
};

export default function ResponsibleTechnologyPage() {
  return (
    <>
      <TechnologyHero />
      <PageScope />
      <PreviewNotContract />
      <ExplorePaths />
      <AuthorityBoundary />
      <TechnologyCategories />
      <Exclusions />
      <OperatingModes />
      <OversightRequests />
      <ScopedQuestion />
      <AdjacentRoutes />
      <TechnologyFAQ />
      <TechnologyCTA />
    </>
  );
}
