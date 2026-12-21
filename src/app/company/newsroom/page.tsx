import type { Metadata } from "next";
import { AnnouncementArchive } from "@/components/newsroom/AnnouncementArchive";
import { DetailOrder } from "@/components/newsroom/DetailOrder";
import { HistoryPrinciples } from "@/components/newsroom/HistoryPrinciples";
import { NewsroomCTA } from "@/components/newsroom/NewsroomCTA";
import { NewsroomFAQ } from "@/components/newsroom/NewsroomFAQ";
import { NewsroomHero } from "@/components/newsroom/NewsroomHero";
import { PageScope } from "@/components/newsroom/PageScope";
import { RelatedDestinations } from "@/components/newsroom/RelatedDestinations";
import { ReleaseModes } from "@/components/newsroom/ReleaseModes";

export const metadata: Metadata = {
  title: "Newsroom",
  description:
    "Official company announcements and updates from Zoiko Sports, a sports technology brand operated by Zoiko Tech Inc., a Zoiko Group company — published only once approved.",
};

export default function NewsroomPage() {
  return (
    <>
      <NewsroomHero />
      <PageScope />
      <AnnouncementArchive />
      <DetailOrder />
      <ReleaseModes />
      <HistoryPrinciples />
      <RelatedDestinations />
      <NewsroomFAQ />
      <NewsroomCTA />
    </>
  );
}
