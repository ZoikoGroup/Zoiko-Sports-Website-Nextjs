import {
  VenueHero,
  VenuePreparation,
  VenueSteps,
  VenueCheckStates,
  VenueSafetyDecision,
  VenueAccountability,
  VenueQuestions,
  VenueCTA,
} from "@/components/venue-readiness";

export default function VenueReadinessPage() {
  return (
    <main>
      <VenueHero />
      <VenuePreparation />
      <VenueSteps />
      <VenueCheckStates />
      <VenueSafetyDecision />
      <VenueAccountability />
      <VenueQuestions />
      <VenueCTA />
    </main>
  );
}
