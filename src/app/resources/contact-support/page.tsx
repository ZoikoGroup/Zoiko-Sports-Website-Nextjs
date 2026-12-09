import type { Metadata } from "next";
import { AdjacentRoutes } from "@/components/contact-support/AdjacentRoutes";
import { CaseLifecycle } from "@/components/contact-support/CaseLifecycle";
import { ChannelRoster } from "@/components/contact-support/ChannelRoster";
import { ContactSupportCTA } from "@/components/contact-support/ContactSupportCTA";
import { ContactSupportFAQ } from "@/components/contact-support/ContactSupportFAQ";
import { ContactSupportHero } from "@/components/contact-support/ContactSupportHero";
import { Eligibility } from "@/components/contact-support/Eligibility";
import { PageScope } from "@/components/contact-support/PageScope";
import { PublicationModes } from "@/components/contact-support/PublicationModes";
import { ResponseStates } from "@/components/contact-support/ResponseStates";
import { SupportBoundaries } from "@/components/contact-support/SupportBoundaries";

export const metadata: Metadata = {
  title: "Contact Support",
  description:
    "Contact support for authenticated and contracted Zoiko Sports customers — available only after staffed intake, eligible markets, authentication and entitlement are verified.",
};

export default function ContactSupportPage() {
  return (
    <>
      <ContactSupportHero />
      <PageScope />
      <Eligibility />
      <ChannelRoster />
      <ResponseStates />
      <PublicationModes />
      <CaseLifecycle />
      <SupportBoundaries />
      <AdjacentRoutes />
      <ContactSupportFAQ />
      <ContactSupportCTA />
    </>
  );
}
