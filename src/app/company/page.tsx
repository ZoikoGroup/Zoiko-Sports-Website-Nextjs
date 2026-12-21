import type { Metadata } from "next";
import { CompanyCTA } from "@/components/company/CompanyCTA";
import { CompanyFAQ } from "@/components/company/CompanyFAQ";
import { CompanyHero } from "@/components/company/CompanyHero";
import { CompanyInformation } from "@/components/company/CompanyInformation";
import { ExploreCompany } from "@/components/company/ExploreCompany";
import { TrustModel } from "@/components/company/TrustModel";
import { WhereItStarts } from "@/components/company/WhereItStarts";
import { WhoWeWorkWith } from "@/components/company/WhoWeWorkWith";
import { WhyAndFocus } from "@/components/company/WhyAndFocus";

export const metadata: Metadata = {
  title: "Company Overview",
  description:
    "Zoiko Sports, from Zoiko Tech Inc., a Zoiko Group company, is building the operating and intelligence layer for connected sport — starting with competition and venue coordination.",
};

export default function CompanyPage() {
  return (
    <>
      <CompanyHero />
      <WhyAndFocus />
      <WhereItStarts />
      <WhoWeWorkWith />
      <CompanyInformation />
      <ExploreCompany />
      <TrustModel />
      <CompanyFAQ />
      <CompanyCTA />
    </>
  );
}
