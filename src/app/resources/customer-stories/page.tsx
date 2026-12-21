import type { Metadata } from "next";
import { AdjacentRoutes } from "@/components/customer-stories/AdjacentRoutes";
import { Audiences } from "@/components/customer-stories/Audiences";
import { ClaimModel } from "@/components/customer-stories/ClaimModel";
import { CustomerStoriesCTA } from "@/components/customer-stories/CustomerStoriesCTA";
import { CustomerStoriesFAQ } from "@/components/customer-stories/CustomerStoriesFAQ";
import { CustomerStoriesHero } from "@/components/customer-stories/CustomerStoriesHero";
import { PageScope } from "@/components/customer-stories/PageScope";
import { ReleaseModes } from "@/components/customer-stories/ReleaseModes";
import { StoryCollection } from "@/components/customer-stories/StoryCollection";
import { StoryPrinciples } from "@/components/customer-stories/StoryPrinciples";

export const metadata: Metadata = {
  title: "Customer Stories",
  description:
    "Approved customer references, shown only once written usage rights and claim-level evidence exist. Each published story states who authorized it, what was actually scoped, and what it does not demonstrate.",
};

export default function CustomerStoriesPage() {
  return (
    <>
      <CustomerStoriesHero />
      <PageScope />
      <Audiences />
      <StoryCollection />
      <ClaimModel />
      <ReleaseModes />
      <StoryPrinciples />
      <AdjacentRoutes />
      <CustomerStoriesFAQ />
      <CustomerStoriesCTA />
    </>
  );
}
