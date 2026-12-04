import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { altBg, Lead, line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

const roles = [
  {
    title: "League / competition operations buyer",
    text: "Whether the operating approach is appropriate for the event and what remains to validate.",
    note: "No guaranteed event continuity or approved start decisions.",
  },
  {
    title: "Venue operations lead",
    text: "Which source-owned updates and checks depend on people, devices, networks and escalation.",
    note: "Not a certification of facility or life-safety readiness.",
  },
  {
    title: "Club or team administrator",
    text: "What happens when coordination information is delayed or unavailable.",
    note: "No promise of team-facing alert delivery without approved evidence.",
  },
  {
    title: "Commercial pilot reviewer",
    text: "Which availability, data-exchange, support and responsibility issues to scope.",
    note: "No service-level or roadmap commitment absent a signed contract.",
  },
  {
    title: "Accessibility visitor",
    text: "How to reach and understand this material without relying on color, motion or graphs.",
    note: "WCAG 2.2 AA applies independent of any status or service claim.",
  },
  {
    title: "Security/privacy diligence reviewer",
    text: "Which evidence statements are current and how to request controlled clarification.",
    note: "No sensitive architecture or control detail is exposed publicly.",
  },
];

export function WhoItsFor() {
  return (
    <section className={`${altBg} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[780px]">
          <SectionTitle>Who this page is written for.</SectionTitle>
          <Lead className="mt-3.5">
            Six jobs recur when reliability is discussed. None implies a guaranteed uptime figure or an automatic safety
            authorization.
          </Lead>
        </Reveal>

        <div className="mt-9 grid gap-6 lg:grid-cols-[1fr_302px]">
          <RevealGroup className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {roles.map((r) => (
              <RevealItem
                key={r.title}
                className={`flex h-full flex-col rounded-[14px] border ${line} bg-white p-[26px] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-24px_rgba(29,20,51,0.35)]`}
              >
                <h3 className="font-heading text-[17px] font-bold leading-[1.3] text-[#24163A]">{r.title}</h3>
                <p className="mt-3 flex-1 text-[14.5px] leading-[1.55] text-ink-muted">{r.text}</p>
                <p className="mt-4 border-t border-[#ECE8E0] pt-2.5 text-[12.5px] italic leading-[1.5] text-[#9C96A8]">
                  {r.note}
                </p>
              </RevealItem>
            ))}
          </RevealGroup>

          <Reveal delay={0.1} className="mx-auto w-full max-w-[302px] lg:mx-0">
            <Photo
              src="/images/reliability/audience-f1-driver-fist.webp"
              alt="A Formula 1 driver in a dark blue racing suit raising a fist in celebration"
              sizes="302px"
              imgClassName="object-center"
              className={`aspect-[302/473] w-full border ${line} lg:aspect-auto lg:h-full`}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
