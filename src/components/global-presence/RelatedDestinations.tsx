import { SmartLink } from "@/components/ui/SmartLink";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { companyHref, cream, line, Photo, sectionPad, SectionTitle, StatusPill, wrap } from "./shared";

const destinations: { title: string; text: string; status?: string; href: string }[] = [
  { title: "Company Overview", text: "What Zoiko Sports is and how it fits within Zoiko.", href: companyHref },
  {
    title: "Leadership & Governance",
    text: "Relevant leadership and governance information once approved.",
    status: "Gated",
    href: "/company/leadership-governance",
  },
  { title: "Newsroom", text: "Company announcements and media resources.", href: "/company/newsroom" },
];

export function RelatedDestinations() {
  return (
    <section className={`bg-white ${sectionPad}`}>
      <div className={`${wrap} grid items-end gap-6 lg:grid-cols-[1fr_303px] lg:gap-2`}>
        <div>
          <Reveal>
            <SectionTitle className="!text-[clamp(1.5rem,2.4vw,1.75rem)]">Related destinations</SectionTitle>
          </Reveal>

          <RevealGroup className="mt-7 grid gap-2 sm:grid-cols-3">
            {destinations.map((d) => (
              <RevealItem key={d.title} className="h-full">
                <SmartLink
                  href={d.href}
                  className={`flex h-full flex-col rounded-xl border ${line} ${cream} p-5 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_18px_36px_-24px_rgba(36,22,58,0.4)]`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-heading text-[14px] font-bold leading-[1.35] text-[#24163A]">{d.title}</h3>
                    {d.status && <StatusPill className="px-2 py-0.5 text-[9px]">{d.status}</StatusPill>}
                  </div>
                  <p className="mt-2 text-[12.5px] leading-[1.55] text-ink-muted">{d.text}</p>
                </SmartLink>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>

        <Reveal delay={0.15} className="mx-auto w-full max-w-[303px]">
          <Photo
            src="/images/global-presence/related-hurdler-clearing-barrier-track.webp"
            alt="A hurdler in an orange and blue kit stretched flat over a barrier on a red track"
            sizes="303px"
            className="aspect-[303/167] w-full rounded-[8px]"
          />
        </Reveal>
      </div>
    </section>
  );
}
