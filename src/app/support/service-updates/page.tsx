import type { Metadata } from "next";
import { ServiceUpdatesBody } from "@/components/service-updates/ServiceUpdatesBody";
import { ServiceUpdatesHero } from "@/components/service-updates/ServiceUpdatesHero";

export const metadata: Metadata = {
  title: "Service Updates",
  description:
    "Published notices about planned work and relevant changes affecting Zoiko Sports services, correction log, and update detail template.",
};

export default function ServiceUpdatesPage() {
  return (
    <>
      <ServiceUpdatesHero />
      <ServiceUpdatesBody />
    </>
  );
}
