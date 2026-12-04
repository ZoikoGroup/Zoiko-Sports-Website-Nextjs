import type { Metadata } from "next";
import { AdjacentRoutes } from "@/components/system-status/AdjacentRoutes";
import { HumanAuthority } from "@/components/system-status/HumanAuthority";
import { ProposedFlows } from "@/components/system-status/ProposedFlows";
import { PublicationGate } from "@/components/system-status/PublicationGate";
import { PublishingRoles } from "@/components/system-status/PublishingRoles";
import { ReleaseStates } from "@/components/system-status/ReleaseStates";
import { ReleaseSteps } from "@/components/system-status/ReleaseSteps";
import { RollupMockup } from "@/components/system-status/RollupMockup";
import { Safeguards } from "@/components/system-status/Safeguards";
import { SystemStatusCTA } from "@/components/system-status/SystemStatusCTA";
import { SystemStatusFAQ } from "@/components/system-status/SystemStatusFAQ";
import { SystemStatusHero } from "@/components/system-status/SystemStatusHero";
import { TermDefinitions } from "@/components/system-status/TermDefinitions";
import { WhoItsFor } from "@/components/system-status/WhoItsFor";

export const metadata: Metadata = {
  title: "System Status",
  description:
    "A withheld system status specification, defined before launch — no live monitoring feed, component inventory, incident history or uptime figure exists today.",
};

export default function SystemStatusPage() {
  return (
    <>
      <SystemStatusHero />
      <PublicationGate />
      <WhoItsFor />
      <ReleaseStates />
      <TermDefinitions />
      <RollupMockup />
      <ProposedFlows />
      <ReleaseSteps />
      <Safeguards />
      <PublishingRoles />
      <HumanAuthority />
      <AdjacentRoutes />
      <SystemStatusFAQ />
      <SystemStatusCTA />
    </>
  );
}
