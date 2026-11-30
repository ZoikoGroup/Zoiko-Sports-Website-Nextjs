import type { Metadata } from "next";
import { ApiHero } from "@/components/api-and-webhooks/ApiHero";
import { DesignProposal } from "@/components/api-and-webhooks/DesignProposal";
import { WhoItsFor } from "@/components/api-and-webhooks/WhoItsFor";
import { TermDefinitions } from "@/components/api-and-webhooks/TermDefinitions";
import { ConnectivityModes } from "@/components/api-and-webhooks/ConnectivityModes";
import { TwoFlows } from "@/components/api-and-webhooks/TwoFlows";
import { SampleDecision } from "@/components/api-and-webhooks/SampleDecision";
import { PilotSteps } from "@/components/api-and-webhooks/PilotSteps";
import { Safeguards } from "@/components/api-and-webhooks/Safeguards";
import { ScopingRoles } from "@/components/api-and-webhooks/ScopingRoles";
import { AvailabilityScope } from "@/components/api-and-webhooks/AvailabilityScope";
import { ApiFAQ } from "@/components/api-and-webhooks/ApiFAQ";
import { ApiCTA } from "@/components/api-and-webhooks/ApiCTA";

export const metadata: Metadata = {
  title: "APIs & Webhooks",
  description:
    "Explore whether a governed API or webhook connection belongs in a scoped pilot — programmatic interfaces are under assessment; no endpoint, key or webhook is currently published.",
};

export default function ApiAndWebhooksPage() {
  return (
    <>
      <ApiHero />
      <DesignProposal />
      <WhoItsFor />
      <TermDefinitions />
      <ConnectivityModes />
      <TwoFlows />
      <SampleDecision />
      <PilotSteps />
      <Safeguards />
      <ScopingRoles />
      <AvailabilityScope />
      <ApiFAQ />
      <ApiCTA />
    </>
  );
}
