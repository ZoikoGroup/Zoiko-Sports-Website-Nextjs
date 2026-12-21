import type { Metadata } from "next";
import { Accountability } from "@/components/platform-overview/Accountability";
import { EventIllustration } from "@/components/platform-overview/EventIllustration";
import { FixtureProblem } from "@/components/platform-overview/FixtureProblem";
import { IntegrateBeforeReplace } from "@/components/platform-overview/IntegrateBeforeReplace";
import { LifecycleSteps } from "@/components/platform-overview/LifecycleSteps";
import { OperatingPillars } from "@/components/platform-overview/OperatingPillars";
import { PlatformCTA } from "@/components/platform-overview/PlatformCTA";
import { PlatformFAQ } from "@/components/platform-overview/PlatformFAQ";
import { PlatformHero } from "@/components/platform-overview/PlatformHero";
import { WhoItServes } from "@/components/platform-overview/WhoItServes";

export const metadata: Metadata = {
  title: "Platform Overview",
  description:
    "Zoiko Sports is being designed as a new operating layer for competition and venue coordination: schedules, readiness, exceptions and decisions across leagues, clubs and venues.",
};

export default function PlatformOverviewPage() {
  return (
    <>
      <PlatformHero />
      <EventIllustration />
      <FixtureProblem />
      <OperatingPillars />
      <LifecycleSteps />
      <Accountability />
      <WhoItServes />
      <IntegrateBeforeReplace />
      <PlatformFAQ />
      <PlatformCTA />
    </>
  );
}
