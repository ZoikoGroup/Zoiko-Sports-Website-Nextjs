import type { Metadata } from "next";
import { SupportHero } from "@/components/help-center/SupportHero";
import { SupportSections } from "@/components/help-center/SupportSections";

export const metadata: Metadata = {
  title: "Help Center",
  description:
    "Find guidance on competition and venue coordination, browse published guides by task, or explore the next appropriate Zoiko Sports support step.",
};

export default function SupportPage() {
  return (
    <>
      <SupportHero />
      <SupportSections />
    </>
  );
}
