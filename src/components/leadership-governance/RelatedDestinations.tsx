import { SmartLink } from "@/components/ui/SmartLink";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { companyHref, contactHref, cream, line, Photo, sectionPad, SectionTitle, StatusPill, wrap } from "./shared";

const destinations: { title: string; text: string; status?: string; href?: string }[] = [
  { title: "Company Overview", text: "What Zoiko Sports is and how it fits within Zoiko.", href: companyHref },
  {
    title: "Global Presence",
    text: "Corporate locations and operating presence.",
    status: "Gated",
    href: "/company/global-presence",
  },
  { title: "Careers", text: "Open roles and employment information.", href: "/company/careers" },
  // Shown as "Not yet linked" in the design, so it carries no link.
  { title: "Zoiko Group", text: "Parent-group destination.", status: "Not yet linked" },
  { title: "Newsroom", text: "Company announcements and media resources.", href: "/company/newsroom" },
  { title: "Contact", text: "Route general, corporate and media enquiries.", href: contactHref },
];

const cardClass = `flex h-full flex-col rounded-xl border ${line} ${cream} p-5`;

function CardBody({ title, text, status }: { title: string; text: string; status?: string }) {
  return (
    <>
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-heading text-[14px] font-bold leading-[1.35] text-[#24163A]">{title}</h3>
        {status && <StatusPill className="px-2 py-0.5 text-[9px]">{status}</StatusPill>}
      </div>
      <p className="mt-2 text-[12.5px] leading-[1.55] text-ink-muted">{text}</p>
    </>
  );
}

export function RelatedDestinations() {
  return (
    <section className={`bg-white ${sectionPad}`}>
      <div className={wrap}>
        <Reveal>
          <SectionTitle className="!text-[clamp(1.5rem,2.4vw,1.75rem)]">Related destinations</SectionTitle>
        </Reveal>

        <div className="mt-7 grid items-stretch gap-4 lg:grid-cols-[1fr_484px]">
          <RevealGroup className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
            {destinations.map((d) => (
              <RevealItem key={d.title} className="h-full">
                {d.href ? (
                  <SmartLink
                    href={d.href}
                    className={`${cardClass} transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_18px_36px_-24px_rgba(36,22,58,0.4)]`}
                  >
                    <CardBody {...d} />
                  </SmartLink>
                ) : (
                  <div className={cardClass}>
                    <CardBody {...d} />
                  </div>
                )}
              </RevealItem>
            ))}
          </RevealGroup>

          <Reveal delay={0.15} className="mx-auto w-full max-w-[484px]">
            <Photo
              src="/images/leadership-governance/related-volleyball-diving-dig-white-kit.webp"
              alt="A volleyball player in a white and blue kit diving full-length to dig the ball"
              sizes="(min-width: 1024px) 484px, 95vw"
              className="aspect-[484/227] w-full rounded-[10px] lg:aspect-auto lg:h-full"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
