import {
  CompHero,
  CompFixturePlan,
  CompDeliveryPhases,
  CompFixtureTimes,
  CompDecisionAuthority,
  CompWorkflowStates,
  CompAccountabilityTable,
  CompQuestions,
  CompCTA,
} from "@/components/solutions-competition-operations";

export default function CompetitionOperationsPage() {
  return (
    <main>
      <CompHero />
      <CompFixturePlan />
      <CompDeliveryPhases />
      <CompFixtureTimes />
      <CompDecisionAuthority />
      <CompWorkflowStates />
      <CompAccountabilityTable />
      <CompQuestions />
      <CompCTA />
    </main>
  );
}
