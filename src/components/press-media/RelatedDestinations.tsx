import Link from "next/link";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { companyHref, contactHref, cream, line, sectionPad, SectionTitle, wrap } from "./shared";

const destinations = [
  { title: "Company Overview", text: "What Zoiko Sports is and how it fits within Zoiko.", href: companyHref },
  {
    title: "Leadership & Governance",
    text: "Leadership and corporate oversight information.",
    href: "/company/leadership-governance",
  },
  { title: "Careers", text: "Open roles and employment information.", href: "/company/careers" },
  { title: "Contact", text: "Route general, corporate and media enquiries.", href: contactHref },
  { title: "Newsroom", text: "Company announcements and media resources.", href: "/company/newsroom" },
  { title: "Trust Overview", text: "Security, privacy, data governance and accessibility.", href: "/trust" },
];

export function RelatedDestinations() {
  return (
    <section className={`border-b ${line} bg-white ${sectionPad}`}>
      <div className={wrap}>
        <Reveal>
          <SectionTitle className="!text-[clamp(1.5rem,2.4vw,1.75rem)]">Related destinations</SectionTitle>
        </Reveal>

        <div className="mt-7 grid items-stretch gap-4 lg:grid-cols-[1fr_484px]">
          <RevealGroup className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
            {destinations.map((d) => (
              <RevealItem key={d.title} className="h-full">
                <Link
                  href={d.href}
                  className={`flex h-full flex-col rounded-xl border ${line} ${cream} p-5 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_18px_36px_-24px_rgba(36,22,58,0.4)]`}
                >
                  <h3 className="font-heading text-[14px] font-bold leading-[1.35] text-[#24163A]">{d.title}</h3>
                  <p className="mt-2 text-[12.5px] leading-[1.55] text-ink-muted">{d.text}</p>
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>

          {/* The design shows this panel empty — likely an image slot still to be supplied. */}
          <Reveal delay={0.15} aria-hidden className={`hidden rounded-xl border ${line} ${cream} lg:block`} />
        </div>
      </div>
    </section>
  );
}
