import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { Lead, line, Photo, sectionPad, SectionTitle, StatusPill, wrap } from "./shared";

const buyers = [
  {
    title: "Leagues & competition organizers",
    text: "Competition directors, operations leaders and event managers coordinating schedules, venues, approvals and delivery.",
  },
  {
    title: "Clubs & teams",
    text: "Club operations managers, secretaries and event-day leads connecting team preparation with organizer and venue responsibilities.",
  },
  {
    title: "Venue operators",
    text: "Venue directors, operations managers and safety/operations leads coordinating readiness and event-day exceptions.",
  },
];

export function WhoWeWorkWith() {
  return (
    <section className={`border-b ${line} bg-white ${sectionPad}`}>
      <div className={`${wrap} grid items-center gap-10 lg:grid-cols-[1fr_293px] lg:gap-10`}>
        <div>
          <Reveal className="max-w-[720px]">
            <SectionTitle>Who we work with</SectionTitle>
            <Lead className="mt-4 text-[15px]">
              Officials, staff and contractors participate within a given event as bounded pilot roles rather than as a
              separate customer tier.
            </Lead>
          </Reveal>

          <RevealGroup className="mt-9 grid gap-4 md:grid-cols-3">
            {buyers.map((b) => (
              <RevealItem
                key={b.title}
                className={`rounded-xl border ${line} bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_36px_-24px_rgba(36,22,58,0.4)]`}
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-heading text-[15px] font-bold leading-[1.35] text-[#24163A]">{b.title}</h3>
                  <StatusPill className="px-2 py-0.5 text-[9.5px]">Initial buyer</StatusPill>
                </div>
                <p className="mt-3 text-[13.5px] leading-[1.6] text-ink-muted">{b.text}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>

        <Reveal delay={0.15} className="mx-auto w-full max-w-[293px]">
          <Photo
            src="/images/company/partners-footballer-running-white-kit.webp"
            alt="A footballer in a white kit and navy shorts running across the pitch in front of a crowd"
            sizes="293px"
            className="aspect-[293/343] w-full rounded-[10px]"
          />
        </Reveal>
      </div>
    </section>
  );
}
