import type { Metadata } from "next";
import { PolicyClauses } from "@/components/privacy-policy/PolicyClauses";
import { PrivacyPolicyHero } from "@/components/privacy-policy/PrivacyPolicyHero";
import { ShortAnswers } from "@/components/privacy-policy/ShortAnswers";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How information is handled when you visit Zoiko Sports or interact with the services covered by this notice.",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PrivacyPolicyHero />
      <ShortAnswers />
      <PolicyClauses />
    </>
  );
}
