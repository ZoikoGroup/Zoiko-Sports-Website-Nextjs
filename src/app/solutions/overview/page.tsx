import {
  OverviewHero,
  OverviewChallenges,
  OverviewPathways,
  OverviewPhases,
  OverviewDecisionAuthority,
  OverviewOrgStart,
  OverviewQuestions,
  OverviewCTA,
} from "@/components/overview";

export default function OverviewPage() {
  return (
    <main>
      <OverviewHero />
      <OverviewChallenges />
      <OverviewPathways />
      <OverviewPhases />
      <OverviewDecisionAuthority />
      <OverviewOrgStart />
      <OverviewQuestions />
      <OverviewCTA />
    </main>
  );
}
