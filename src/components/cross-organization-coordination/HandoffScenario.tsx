import { Reveal } from "@/components/ui/Reveal";
import { altBg, Lead, line, Photo, type PillTone, sectionPad, SectionTitle, StatusPill, wrap } from "./shared";

type HandoffEvent = {
  time: string;
  symbol: string;
  badge: string;
  tone: PillTone;
  role: string;
  summary: string;
  boundary: string;
  gridClass: string;
};

const events: HandoffEvent[] = [
  {
    time: "08:45 PDT",
    symbol: "○",
    badge: "Request",
    tone: "white",
    role: "COMPETITION ORGANIZER",
    summary: "Proposes moving the fixture start from 12:15 to 12:25 because of entry congestion.",
    boundary: "A pending request, not an approved one.",
    gridClass: "lg:col-start-1 lg:row-start-1",
  },
  {
    time: "08:51 PDT",
    symbol: "⌛",
    badge: "Review",
    tone: "yellow",
    role: "COMPETITION DIRECTOR",
    summary: "Examines the event dependencies, the request reason and the venue input.",
    boundary: "Authorization has to be independently proved. Nothing is approved automatically.",
    gridClass: "lg:col-start-3 lg:row-start-1",
  },
  {
    time: "08:55 PDT",
    symbol: "✓",
    badge: "Approve",
    tone: "green",
    role: "COMPETITION DIRECTOR",
    summary: "Authorizes the revised time, with reason, organization, role and timestamp recorded.",
    boundary: "Decision history is required. There is no auto-approval.",
    gridClass: "lg:col-start-1 lg:row-start-2",
  },
  {
    time: "09:01 PDT",
    symbol: "✓",
    badge: "Acknowledge",
    tone: "green",
    role: "CLUB OPERATIONS",
    summary: "Acknowledges receipt of the approved time, where the feature and policy support it.",
    boundary: "An acknowledgment is not a new sporting decision.",
    gridClass: "lg:col-start-3 lg:row-start-2",
  },
];

export function HandoffScenario() {
  return (
    <section className={`${altBg} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[780px]">
          <span className="inline-flex rounded-full bg-[#FDCF24] px-3 py-1.5 text-[11.5px] font-extrabold uppercase tracking-[0.043em] text-[#24163A]">
            FICTIONAL SCENARIO — RIVERSIDE INVITATIONAL AT NORTHFIELD ARENA
          </span>
          <SectionTitle className="mt-3.5">One handoff, six events.</SectionTitle>
          <Lead className="mt-3.5">
            Entry congestion prompts a request to move a fixture start. Times are fictional local event times (PDT), not
            telemetry, a commitment or a claim that this is deployed.
          </Lead>
        </Reveal>

        <div className="mt-9 grid gap-5 lg:grid-cols-3 lg:grid-rows-2">
          {events.map((ev, i) => (
            <Reveal
              key={ev.time}
              delay={i * 0.06}
              className={`${ev.gridClass} flex flex-col justify-between rounded-2xl border ${line} bg-white p-6`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2.5">
                  <span className="font-heading text-[15px] font-extrabold text-[#4A3A66]">{ev.time}</span>
                  <StatusPill symbol={ev.symbol} label={ev.badge} tone={ev.tone} />
                </div>

                <p className="mt-3 text-[13px] font-bold uppercase tracking-[0.031em] text-[#5D5670]">{ev.role}</p>
                <p className="mt-2.5 text-[15.5px] font-semibold leading-[1.5] text-[#24163A]">{ev.summary}</p>
              </div>

              <p className="mt-4 border-t border-[#ECE8E0] pt-2.5 text-[13.5px] leading-[1.55] text-[#5D5670]">
                <strong className="font-bold text-[#5D5670]">Boundary:</strong> {ev.boundary}
              </p>
            </Reveal>
          ))}

          <Reveal delay={0.1} className="min-h-[360px] lg:col-start-2 lg:row-start-1 lg:row-span-2">
            <Photo
              src="/images/cross-organization-coordination/scenario-volleyball-pass.webp"
              alt="A volleyball player kneeling on one knee to pass the ball in a white and blue uniform"
              sizes="(min-width: 1024px) 400px, 95vw"
              imgClassName="object-center"
              className={`h-full min-h-[360px] w-full border ${line} bg-white`}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
