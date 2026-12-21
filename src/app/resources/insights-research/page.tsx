import type { Metadata } from "next";
import { AdjacentRoutes } from "@/components/insights-research/AdjacentRoutes";
import { ArticleCardSchema } from "@/components/insights-research/ArticleCardSchema";
import { Audiences } from "@/components/insights-research/Audiences";
import { CoordinationTopics } from "@/components/insights-research/CoordinationTopics";
import { DetailRegions } from "@/components/insights-research/DetailRegions";
import { EvidencePrinciples } from "@/components/insights-research/EvidencePrinciples";
import { InsightsCTA } from "@/components/insights-research/InsightsCTA";
import { InsightsFAQ } from "@/components/insights-research/InsightsFAQ";
import { InsightsHero } from "@/components/insights-research/InsightsHero";
import { PageScope } from "@/components/insights-research/PageScope";
import { ReaderRoles } from "@/components/insights-research/ReaderRoles";
import { ReleaseModes } from "@/components/insights-research/ReleaseModes";

export const metadata: Metadata = {
  title: "Insights & Research",
  description:
    "Approved analysis of how event organizations coordinate work — with methods, limitations and the line between observed evidence and interpretation. Not a live research hub until a named editorial owner and reviewed inventory exist.",
};

export default function InsightsResearchPage() {
  return (
    <>
      <InsightsHero />
      <PageScope />
      <Audiences />
      <CoordinationTopics />
      <ArticleCardSchema />
      <DetailRegions />
      <ReleaseModes />
      <ReaderRoles />
      <EvidencePrinciples />
      <AdjacentRoutes />
      <InsightsFAQ />
      <InsightsCTA />
    </>
  );
}
