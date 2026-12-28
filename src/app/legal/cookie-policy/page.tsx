import type { Metadata } from "next";
import { CookieClauses } from "@/components/cookie-policy/CookieClauses";
import { CookiePolicyHero } from "@/components/cookie-policy/CookiePolicyHero";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description:
    "Learn which cookies and similar technologies are used on this site and how your available choices work.",
};

export default function CookiePolicyPage() {
  return (
    <>
      <CookiePolicyHero />
      <CookieClauses />
    </>
  );
}
