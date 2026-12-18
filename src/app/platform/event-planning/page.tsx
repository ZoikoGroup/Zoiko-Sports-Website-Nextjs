import type { Metadata } from "next";
import { ConnectedSteps } from "@/components/event-planning/ConnectedSteps";
import { EventPlanningCTA } from "@/components/event-planning/EventPlanningCTA";
import { EventPlanningFAQ } from "@/components/event-planning/EventPlanningFAQ";
import { EventPlanningHero } from "@/components/event-planning/EventPlanningHero";
import { InScope } from "@/components/event-planning/InScope";
import { ReadinessDependencies } from "@/components/event-planning/ReadinessDependencies";
import { Responsibilities } from "@/components/event-planning/Responsibilities";
import { ScheduleSource } from "@/components/event-planning/ScheduleSource";
import { WhyPlanningFragments } from "@/components/event-planning/WhyPlanningFragments";

export const metadata: Metadata = {
  title: "Event Planning",
  description:
    "Zoiko Sports is being designed to connect fixture context, responsibilities and venue preparation so teams can plan events across organizational boundaries.",
};

export default function EventPlanningPage() {
  return (
    <>
      <EventPlanningHero />
      <WhyPlanningFragments />
      <ConnectedSteps />
      <ScheduleSource />
      <Responsibilities />
      <ReadinessDependencies />
      <InScope />
      <EventPlanningFAQ />
      <EventPlanningCTA />
    </>
  );
}
