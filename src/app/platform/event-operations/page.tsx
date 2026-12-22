import type { Metadata } from "next";
import { DelayDecision } from "@/components/event-operations/DelayDecision";
import { DistinctStates } from "@/components/event-operations/DistinctStates";
import { EventCTA } from "@/components/event-operations/EventCTA";
import { EventFAQ } from "@/components/event-operations/EventFAQ";
import { EventHero } from "@/components/event-operations/EventHero";
import { EventTimeline } from "@/components/event-operations/EventTimeline";
import { RoleAccountability } from "@/components/event-operations/RoleAccountability";
import { VerifiedDirection } from "@/components/event-operations/VerifiedDirection";

export const metadata: Metadata = {
  title: "Event-Day Coordination",
  description:
    "How Zoiko Sports is being designed to help organizers, venues and clubs keep event-day issues, owners, decisions and acknowledgments clear.",
};

export default function EventOperationsPage() {
  return (
    <>
      <EventHero />
      <EventTimeline />
      <DelayDecision />
      <DistinctStates />
      <RoleAccountability />
      <VerifiedDirection />
      <EventFAQ />
      <EventCTA />
    </>
  );
}
