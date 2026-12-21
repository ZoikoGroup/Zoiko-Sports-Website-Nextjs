import type { Metadata } from "next";
import { AdjacentRoutes } from "@/components/release-notes/AdjacentRoutes";
import { Audiences } from "@/components/release-notes/Audiences";
import { AvailabilityLegend } from "@/components/release-notes/AvailabilityLegend";
import { ChangeArchive } from "@/components/release-notes/ChangeArchive";
import { DetailOrder } from "@/components/release-notes/DetailOrder";
import { HistoryPrinciples } from "@/components/release-notes/HistoryPrinciples";
import { PageScope } from "@/components/release-notes/PageScope";
import { ReleaseModes } from "@/components/release-notes/ReleaseModes";
import { ReleaseNotesCTA } from "@/components/release-notes/ReleaseNotesCTA";
import { ReleaseNotesFAQ } from "@/components/release-notes/ReleaseNotesFAQ";
import { ReleaseNotesHero } from "@/components/release-notes/ReleaseNotesHero";

export const metadata: Metadata = {
  title: "Release Notes",
  description:
    "Changes to released Zoiko Sports product experiences, with scope, availability and important limitations clearly identified — a verified history of shipped public changes, never an aspirational roadmap.",
};

export default function ReleaseNotesPage() {
  return (
    <>
      <ReleaseNotesHero />
      <PageScope />
      <Audiences />
      <ChangeArchive />
      <AvailabilityLegend />
      <DetailOrder />
      <ReleaseModes />
      <HistoryPrinciples />
      <AdjacentRoutes />
      <ReleaseNotesFAQ />
      <ReleaseNotesCTA />
    </>
  );
}
