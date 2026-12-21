import type { Metadata } from "next";
import { AdjacentRoutes } from "@/components/resources/AdjacentRoutes";
import { ContentTypes } from "@/components/resources/ContentTypes";
import { FeaturedSlot } from "@/components/resources/FeaturedSlot";
import { MenuPrinciples } from "@/components/resources/MenuPrinciples";
import { OrientByTask } from "@/components/resources/OrientByTask";
import { PageScope } from "@/components/resources/PageScope";
import { PublicationSequence } from "@/components/resources/PublicationSequence";
import { ReleaseModes } from "@/components/resources/ReleaseModes";
import { ResourcesCTA } from "@/components/resources/ResourcesCTA";
import { ResourcesFAQ } from "@/components/resources/ResourcesFAQ";
import { ResourcesHero } from "@/components/resources/ResourcesHero";

export const metadata: Metadata = {
  title: "Resource Center",
  description:
    "An evidence-gated home for approved public guidance about planning, preparing and coordinating sports operations across organizations. Each resource type publishes only on its own approved evidence.",
};

export default function ResourcesPage() {
  return (
    <>
      <ResourcesHero />
      <PageScope />
      <OrientByTask />
      <ContentTypes />
      <FeaturedSlot />
      <PublicationSequence />
      <ReleaseModes />
      <MenuPrinciples />
      <AdjacentRoutes />
      <ResourcesFAQ />
      <ResourcesCTA />
    </>
  );
}
