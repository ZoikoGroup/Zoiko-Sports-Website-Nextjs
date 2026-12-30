import type { Metadata } from "next";
import { AcceptableUseHero } from "@/components/acceptable-use/AcceptableUseHero";
import { JumpToNav } from "@/components/acceptable-use/JumpToNav";
import { PolicyClauses } from "@/components/acceptable-use/PolicyClauses";

export const metadata: Metadata = {
  title: "Acceptable Use Policy",
  description:
    "Applicability, authorized use rules, reporting concerns, enforcement, and review processes for Zoiko Sports services.",
};

export default function AcceptableUsePage() {
  return (
    <>
      <AcceptableUseHero />
      <JumpToNav />
      <PolicyClauses />
    </>
  );
}
