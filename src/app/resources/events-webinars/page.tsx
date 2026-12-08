import type { Metadata } from "next";
import { AdjacentRoutes } from "@/components/events-webinars/AdjacentRoutes";
import { Audiences } from "@/components/events-webinars/Audiences";
import { DetailRegions } from "@/components/events-webinars/DetailRegions";
import { EventCardSchema } from "@/components/events-webinars/EventCardSchema";
import { EventsCTA } from "@/components/events-webinars/EventsCTA";
import { EventsFAQ } from "@/components/events-webinars/EventsFAQ";
import { EventsHero } from "@/components/events-webinars/EventsHero";
import { InvitationPrinciples } from "@/components/events-webinars/InvitationPrinciples";
import { PageScope } from "@/components/events-webinars/PageScope";
import { ReleaseModes } from "@/components/events-webinars/ReleaseModes";
import { SessionTypes } from "@/components/events-webinars/SessionTypes";

export const metadata: Metadata = {
  title: "Events & Webinars",
  description:
    "A conditional destination for confirmed sessions and published event resources about sports-operations coordination — not evidence that a live webinar, registration service or speaker program exists today.",
};

export default function EventsWebinarsPage() {
  return (
    <>
      <EventsHero />
      <PageScope />
      <Audiences />
      <SessionTypes />
      <EventCardSchema />
      <DetailRegions />
      <ReleaseModes />
      <InvitationPrinciples />
      <AdjacentRoutes />
      <EventsFAQ />
      <EventsCTA />
    </>
  );
}
