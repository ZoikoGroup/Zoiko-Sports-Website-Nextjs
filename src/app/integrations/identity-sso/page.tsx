import type { Metadata } from "next";
import { SsoHero } from "@/components/identity-sso/SsoHero";
import { DesignProposal } from "@/components/identity-sso/DesignProposal";
import { WhoItsFor } from "@/components/identity-sso/WhoItsFor";
import { TwoChecks } from "@/components/identity-sso/TwoChecks";
import { SampleMembership } from "@/components/identity-sso/SampleMembership";
import { PilotSteps } from "@/components/identity-sso/PilotSteps";
import { FederationOptions } from "@/components/identity-sso/FederationOptions";
import { ScopingRoles } from "@/components/identity-sso/ScopingRoles";
import { PrivacySecurity } from "@/components/identity-sso/PrivacySecurity";
import { AvailabilityProof } from "@/components/identity-sso/AvailabilityProof";
import { SsoFAQ } from "@/components/identity-sso/SsoFAQ";
import { SsoCTA } from "@/components/identity-sso/SsoCTA";

export const metadata: Metadata = {
  title: "Identity & SSO",
  description:
    "How identity federation could be assessed alongside organization, event and role-based access for competition operations — a gated design proposal, not a live SSO capability.",
};

export default function IdentitySsoPage() {
  return (
    <>
      <SsoHero />
      <DesignProposal />
      <WhoItsFor />
      <TwoChecks />
      <SampleMembership />
      <PilotSteps />
      <FederationOptions />
      <ScopingRoles />
      <PrivacySecurity />
      <AvailabilityProof />
      <SsoFAQ />
      <SsoCTA />
    </>
  );
}
