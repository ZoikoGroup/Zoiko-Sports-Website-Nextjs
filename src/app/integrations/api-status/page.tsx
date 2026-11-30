import type { Metadata } from "next";
import { StatusHero } from "@/components/api-status/StatusHero";
import { PublicationGate } from "@/components/api-status/PublicationGate";
import { WhoItsFor } from "@/components/api-status/WhoItsFor";
import { ReleaseStates } from "@/components/api-status/ReleaseStates";
import { TermDefinitions } from "@/components/api-status/TermDefinitions";
import { RollupMockup } from "@/components/api-status/RollupMockup";
import { ReleaseSteps } from "@/components/api-status/ReleaseSteps";
import { Safeguards } from "@/components/api-status/Safeguards";
import { PublishingRoles } from "@/components/api-status/PublishingRoles";
import { AvailabilityRelease } from "@/components/api-status/AvailabilityRelease";
import { StatusFAQ } from "@/components/api-status/StatusFAQ";
import { StatusCTA } from "@/components/api-status/StatusCTA";

export const metadata: Metadata = {
  title: "API Status",
  description:
    "A withheld status page, specified before it exists — how availability for released public interfaces could one day be reported. No monitoring feed or uptime figure is live today.",
};

export default function ApiStatusPage() {
  return (
    <>
      <StatusHero />
      <PublicationGate />
      <WhoItsFor />
      <ReleaseStates />
      <TermDefinitions />
      <RollupMockup />
      <ReleaseSteps />
      <Safeguards />
      <PublishingRoles />
      <AvailabilityRelease />
      <StatusFAQ />
      <StatusCTA />
    </>
  );
}
