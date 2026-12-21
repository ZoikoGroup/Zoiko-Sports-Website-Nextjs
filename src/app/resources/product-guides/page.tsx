import type { Metadata } from "next";
import { AdjacentRoutes } from "@/components/product-guides/AdjacentRoutes";
import { DetailRegions } from "@/components/product-guides/DetailRegions";
import { GuideAuthority } from "@/components/product-guides/GuideAuthority";
import { GuideCardSchema } from "@/components/product-guides/GuideCardSchema";
import { PageScope } from "@/components/product-guides/PageScope";
import { ProductGuidesCTA } from "@/components/product-guides/ProductGuidesCTA";
import { ProductGuidesFAQ } from "@/components/product-guides/ProductGuidesFAQ";
import { ProductGuidesHero } from "@/components/product-guides/ProductGuidesHero";
import { ReaderRoles } from "@/components/product-guides/ReaderRoles";
import { ReleaseModes } from "@/components/product-guides/ReleaseModes";
import { SixJobs } from "@/components/product-guides/SixJobs";

export const metadata: Metadata = {
  title: "Product Guides",
  description:
    "Release-matched guidance on how approved Zoiko Sports workflows may be used for event preparation, coordination and review. Not a live guide library until an owner-approved inventory exists.",
};

export default function ProductGuidesPage() {
  return (
    <>
      <ProductGuidesHero />
      <PageScope />
      <SixJobs />
      <GuideCardSchema />
      <DetailRegions />
      <ReleaseModes />
      <ReaderRoles />
      <GuideAuthority />
      <AdjacentRoutes />
      <ProductGuidesFAQ />
      <ProductGuidesCTA />
    </>
  );
}
