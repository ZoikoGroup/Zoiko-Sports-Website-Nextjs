import type { Metadata } from "next";
import { AuthorityBoundary } from "@/components/leadership-governance/AuthorityBoundary";
import { BoardAndLocations } from "@/components/leadership-governance/BoardAndLocations";
import { GovernanceScope } from "@/components/leadership-governance/GovernanceScope";
import { LeadershipCTA } from "@/components/leadership-governance/LeadershipCTA";
import { LeadershipFAQ } from "@/components/leadership-governance/LeadershipFAQ";
import { LeadershipHero } from "@/components/leadership-governance/LeadershipHero";
import { LeadershipRoster } from "@/components/leadership-governance/LeadershipRoster";
import { RelatedDestinations } from "@/components/leadership-governance/RelatedDestinations";
import { Responsibility } from "@/components/leadership-governance/Responsibility";

export const metadata: Metadata = {
  title: "Leadership & Governance",
  description:
    "Leadership and corporate oversight information for Zoiko Sports and Zoiko Tech Inc., published only after independent verification — never as placeholder profiles or implied governance claims.",
};

export default function LeadershipGovernancePage() {
  return (
    <>
      <LeadershipHero />
      <Responsibility />
      <GovernanceScope />
      <LeadershipRoster />
      <AuthorityBoundary />
      <BoardAndLocations />
      <RelatedDestinations />
      <LeadershipFAQ />
      <LeadershipCTA />
    </>
  );
}
