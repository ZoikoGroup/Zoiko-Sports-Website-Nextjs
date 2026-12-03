import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { altBg, Lead, line, sectionPad, SectionTitle, StatusPill, wrap } from "./shared";

const audiences = [
  {
    title: "Competition organizers",
    text: "Scheduling, approvals and cross-organization coordination for the initial pilot wedge.",
    status: "PILOT-SCOPED",
  },
  {
    title: "Venue operators",
    text: "Local venue readiness, access and safety procedures that remain entirely their own.",
    status: "PILOT-SCOPED",
  },
  {
    title: "Clubs & teams",
    text: "Participation, handoffs and acknowledgment within an agreed event.",
    status: "PILOT-SCOPED",
  },
  {
    title: "Broader sports market",
    text: "Wider market and sport coverage beyond the initial commercial wedge.",
    status: "NOT YET IN SCOPE",
  },
];

export function AudienceScope() {
  return (
    <section className={`${altBg} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[780px]">
          <SectionTitle>Who this page is written for.</SectionTitle>
          <Lead className="mt-3.5">
            Continuity responsibilities differ across competition organizers, venue operators and clubs. Each description
            reflects the initial pilot wedge — never a released market or sport commitment.
          </Lead>
        </Reveal>

        <RevealGroup className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4">
          {audiences.map((a) => (
            <RevealItem
              key={a.title}
              className={`flex h-full flex-col justify-between border ${line} border-t-[2.4px] border-t-[#24163A] bg-white px-5 py-6 transition-colors duration-300 hover:bg-[#FAF9F5]`}
            >
              <div>
                <h3 className="font-heading text-[15px] font-extrabold text-[#24163A]">{a.title}</h3>
                <p className="mt-2 text-[13px] leading-[1.5] text-ink-muted">{a.text}</p>
              </div>
              <div className="mt-4">
                <StatusPill>{a.status}</StatusPill>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
