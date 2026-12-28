import type { Metadata } from "next";
import { TermsClauses } from "@/components/terms/TermsClauses";
import { TermsHero } from "@/components/terms/TermsHero";
import { WhatTermsCover } from "@/components/terms/WhatTermsCover";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "Terms of Use covering public website, account portal, products and services, and pilots under Zoiko Sports scope governance.",
};

export default function TermsPage() {
  return (
    <>
      <TermsHero />
      <WhatTermsCover />
      <TermsClauses />
    </>
  );
}
