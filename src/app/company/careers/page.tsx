import type { Metadata } from "next";
import { CandidateSafety } from "@/components/careers/CandidateSafety";
import { CareersCTA } from "@/components/careers/CareersCTA";
import { CareersFAQ } from "@/components/careers/CareersFAQ";
import { CareersHero } from "@/components/careers/CareersHero";
import { DetailOrder } from "@/components/careers/DetailOrder";
import { HiringPrinciples } from "@/components/careers/HiringPrinciples";
import { PageScope } from "@/components/careers/PageScope";
import { RelatedDestinations } from "@/components/careers/RelatedDestinations";
import { ReleaseModes } from "@/components/careers/ReleaseModes";
import { RoleSearch } from "@/components/careers/RoleSearch";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Careers at Zoiko Sports, a sports technology brand operated by Zoiko Tech Inc., a Zoiko Group company — open roles are listed only with an approved requisition and a secure way to apply.",
};

export default function CareersPage() {
  return (
    <>
      <CareersHero />
      <PageScope />
      <RoleSearch />
      <DetailOrder />
      <CandidateSafety />
      <ReleaseModes />
      <HiringPrinciples />
      <RelatedDestinations />
      <CareersFAQ />
      <CareersCTA />
    </>
  );
}
