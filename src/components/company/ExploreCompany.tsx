import { SmartLink } from "@/components/ui/SmartLink";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { altBg, contactHref, Lead, line, Photo, sectionPad, SectionTitle, StatusPill, wrap } from "./shared";

const destinations = [
  {
    title: "Leadership & Governance",
    text: "Relevant leadership and governance information once approved.",
    status: "Gated",
    href: "/company/leadership-governance",
  },
  {
    title: "Global Presence",
    text: "Corporate locations and operating presence, distinguishing HQ from registered offices.",
    status: "Gated",
    href: "/company/global-presence",
  },
  { title: "Newsroom", text: "Company announcements and media resources.", href: "/company/newsroom" },
  { title: "Careers", text: "Open roles and employment information.", href: "/company/careers" },
  { title: "Contact", text: "Route general, corporate, media and commercial enquiries appropriately.", href: contactHref },
  {
    title: "Zoiko Tech Inc.",
    text: "Corporate owner and operator destination.",
    status: "External",
    // TODO: confirm the official corporate URL (same as the Company mega menu).
    href: "https://www.zoikotech.com",
  },
];

export function ExploreCompany() {
  return (
    <section className={`${altBg} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal>
          <SectionTitle>Explore Company</SectionTitle>
          <Lead className="mt-3 text-[15px]">
            Destinations shown as gated are not yet approved for public content and carry no live page today.
          </Lead>
        </Reveal>

        <div className="mt-8 grid items-stretch gap-4 lg:grid-cols-[1fr_293px]">
          <RevealGroup className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
            {destinations.map((d) => (
              <RevealItem key={d.title} className="h-full">
                <SmartLink
                  href={d.href}
                  className={`flex h-full flex-col rounded-xl border ${line} bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_36px_-24px_rgba(36,22,58,0.4)]`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-heading text-[14.5px] font-bold leading-[1.35] text-[#24163A]">{d.title}</h3>
                    {d.status && <StatusPill className="px-2 py-0.5 text-[9.5px]">{d.status}</StatusPill>}
                  </div>
                  <p className="mt-2.5 text-[13px] leading-[1.6] text-ink-muted">{d.text}</p>
                </SmartLink>
              </RevealItem>
            ))}
          </RevealGroup>

          <Reveal delay={0.15} className="mx-auto w-full max-w-[293px]">
            <Photo
              src="/images/company/explore-rugby-player-ball-carry.webp"
              alt="A rugby player in a grey and black kit carrying the ball in both hands at speed"
              sizes="293px"
              className="aspect-[294/268] w-full rounded-[10px] lg:aspect-auto lg:h-full"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
