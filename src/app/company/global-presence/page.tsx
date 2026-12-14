import type { Metadata } from "next";
import { CorporateIdentity } from "@/components/global-presence/CorporateIdentity";
import { CorporateOffices } from "@/components/global-presence/CorporateOffices";
import { GlobalPresenceCTA } from "@/components/global-presence/GlobalPresenceCTA";
import { GlobalPresenceFAQ } from "@/components/global-presence/GlobalPresenceFAQ";
import { GlobalPresenceHero } from "@/components/global-presence/GlobalPresenceHero";
import { MapsNote } from "@/components/global-presence/MapsNote";
import { OfficeMeaning } from "@/components/global-presence/OfficeMeaning";
import { RelatedDestinations } from "@/components/global-presence/RelatedDestinations";

export const metadata: Metadata = {
  title: "Global Presence",
  description:
    "Where Zoiko Sports is headquartered, and how that relates — and does not relate — to the business. Only currently approved corporate office facts are stated.",
};

export default function GlobalPresencePage() {
  return (
    <>
      <GlobalPresenceHero />
      <CorporateOffices />
      <OfficeMeaning />
      <CorporateIdentity />
      <MapsNote />
      <RelatedDestinations />
      <GlobalPresenceFAQ />
      <GlobalPresenceCTA />
    </>
  );
}
