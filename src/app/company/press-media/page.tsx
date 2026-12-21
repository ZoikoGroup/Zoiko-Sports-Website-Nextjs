import type { Metadata } from "next";
import { CompanyInformation } from "@/components/press-media/CompanyInformation";
import { MediaAssets } from "@/components/press-media/MediaAssets";
import { OfficialNews } from "@/components/press-media/OfficialNews";
import { PressCTA } from "@/components/press-media/PressCTA";
import { PressFAQ } from "@/components/press-media/PressFAQ";
import { PressHero } from "@/components/press-media/PressHero";
import { RelatedDestinations } from "@/components/press-media/RelatedDestinations";
import { UsageRights } from "@/components/press-media/UsageRights";

export const metadata: Metadata = {
  title: "Press & Media",
  description:
    "Approved company information, current official announcements and permitted media materials for Zoiko Sports, a sports technology brand operated by Zoiko Tech Inc., a Zoiko Group company.",
};

export default function PressMediaPage() {
  return (
    <>
      <PressHero />
      <CompanyInformation />
      <OfficialNews />
      <MediaAssets />
      <UsageRights />
      <RelatedDestinations />
      <PressFAQ />
      <PressCTA />
    </>
  );
}
