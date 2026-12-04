import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { altBg, Lead, line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

const roles = [
  {
    title: "Public prospect / procurement",
    text: "Whether actively monitored service areas are visible before committing to a pilot.",
    note: "Not evidence that a live, monitored status feed exists today.",
  },
  {
    title: "Leagues and organizers",
    text: "Whether a verified platform issue could affect cross-organization coordination.",
    note: "Component impact only — the organizer retains every event decision.",
  },
  {
    title: "Venue operations",
    text: "A clear line between application availability and on-site safety readiness.",
    note: "Never a substitute for a venue’s own safety procedure.",
  },
  {
    title: "Ops / comms reviewers (proposed)",
    text: "A safe way to publish, revise or withdraw an incident note.",
    note: "Not a claim that a reviewing workflow is already staffed.",
  },
  {
    title: "Accessibility / mobile users",
    text: "A readable status at 320px, by keyboard, without relying on color.",
    note: "Not a claim that the page is live to test against today.",
  },
  {
    title: "Clubs and event staff",
    text: "Whether an update is current, and exactly when it changed.",
    note: "Observed vs. published timing only, never a guaranteed cadence.",
  },
];

export function WhoItsFor() {
  return (
    <section className={`${altBg} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[760px]">
          <SectionTitle>Who this specification is for.</SectionTitle>
          <Lead className="mt-3.5">
            Six jobs recur when a status destination is discussed. None implies a live monitoring feed or confirmed
            uptime today.
          </Lead>
        </Reveal>

        <div className="mt-9 grid gap-6 lg:grid-cols-[1fr_302px]">
          <RevealGroup className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {roles.map((r) => (
              <RevealItem
                key={r.title}
                className={`flex h-full flex-col rounded-[14px] border ${line} bg-[#F6F5F0] p-[26px] transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_18px_40px_-24px_rgba(29,20,51,0.35)]`}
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
              src="/images/system-status/audience-tennis-blue-court.webp"
              alt="A tennis player in white kit lunging across a blue hard court toward a tennis ball"
              sizes="302px"
              imgClassName="object-center"
              className={`aspect-[302/450] w-full border ${line} lg:aspect-auto lg:h-full`}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
