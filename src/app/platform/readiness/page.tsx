import type { Metadata } from "next";
import { ChangesAndBlockers } from "@/components/readiness/ChangesAndBlockers";
import { FixtureExample } from "@/components/readiness/FixtureExample";
import { ReadinessCTA } from "@/components/readiness/ReadinessCTA";
import { ReadinessFAQ } from "@/components/readiness/ReadinessFAQ";
import { ReadinessHero } from "@/components/readiness/ReadinessHero";
import { RolesAndStages } from "@/components/readiness/RolesAndStages";
import { ScopeAndValue } from "@/components/readiness/ScopeAndValue";
import { SystemFit } from "@/components/readiness/SystemFit";

export const metadata: Metadata = {
  title: "Readiness",
  description:
    "Zoiko Sports is being designed to connect fixture requirements, responsible teams and review steps around one event, keeping owners, checkers and event authorities distinct.",
};

export default function ReadinessPage() {
  return (
    <>
      <ReadinessHero />
      <FixtureExample />
      <RolesAndStages />
      <ChangesAndBlockers />
      <ScopeAndValue />
      <SystemFit />
      <ReadinessFAQ />
      <ReadinessCTA />
    </>
  );
}
