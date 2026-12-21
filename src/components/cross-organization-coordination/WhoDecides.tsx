import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { altBg, Lead, line, type PillTone, sectionPad, SectionTitle, StatusPill, wrap } from "./shared";

type LaneRow = {
  action: string;
  symbol: string;
  label: string;
  tone: PillTone;
};

type Lane = {
  lane: string;
  title: string;
  rows: LaneRow[];
  note: string;
};

const lanes: Lane[] = [
  {
    lane: "LANE 1",
    title: "Competition organizer",
    rows: [
      { action: "Request", symbol: "✓", label: "Can", tone: "green" },
      { action: "Contribute", symbol: "✓", label: "Can", tone: "green" },
      { action: "Decide", symbol: "✓", label: "Can", tone: "green" },
      { action: "Acknowledge", symbol: "–", label: "Not applicable", tone: "neutral" },
    ],
    note: "Holds competition timing authority within its own events only.",
  },
  {
    lane: "LANE 2",
    title: "Venue operations",
    rows: [
      { action: "Request", symbol: "✓", label: "Can", tone: "green" },
      { action: "Contribute", symbol: "✓", label: "Can", tone: "green" },
      { action: "Decide", symbol: "✕", label: "Cannot", tone: "red" },
      { action: "Acknowledge", symbol: "✓", label: "Can", tone: "green" },
    ],
    note: "Contributes venue input and readiness. Cannot change the competition-wide start.",
  },
  {
    lane: "LANE 3",
    title: "Club operations",
    rows: [
      { action: "Request", symbol: "◐", label: "Clarification only", tone: "blue" },
      { action: "Contribute", symbol: "✕", label: "Cannot", tone: "red" },
      { action: "Decide", symbol: "✕", label: "Cannot", tone: "red" },
      { action: "Acknowledge", symbol: "✓", label: "Can", tone: "green" },
    ],
    note: "Sees approved shared facts and may ask for clarification. No access to private venue evidence.",
  },
  {
    lane: "LANE 4",
    title: "Officials coordination",
    rows: [
      { action: "Request", symbol: "✕", label: "Cannot", tone: "red" },
      { action: "Contribute", symbol: "✕", label: "Cannot", tone: "red" },
      { action: "Decide", symbol: "✕", label: "Cannot", tone: "red" },
      { action: "Acknowledge", symbol: "◐", label: "If policy supports", tone: "blue" },
    ],
    note: "Sees confirmed briefing and appointment-relevant facts for scoped appointments only.",
  },
];

const visibilityClasses = [
  {
    code: "CLASS 1",
    title: "Public approved fact",
    text: "Information cleared for anyone to see, such as a clearly labeled fictional story on this page.",
    bg: "bg-white",
  },
  {
    code: "CLASS 2",
    title: "Shared scoped fact",
    text: "An approved fact visible only to the organizations, roles and event it is scoped to.",
    bg: "bg-[#FAF3D6]",
  },
  {
    code: "CLASS 3",
    title: "Private source evidence",
    text: "Evidence held by one organization. Referenced for review, but never exposed by default.",
    bg: "bg-[#E9E4F3]",
  },
];

export function WhoDecides() {
  return (
    <section className={`${altBg} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[820px]">
          <SectionTitle>Who decides.</SectionTitle>
          <Lead className="mt-3.5">
            Four organization lanes, each with its own permissions. Taking part in an event does not confer authority
            over it.
          </Lead>
        </Reveal>

        <RevealGroup className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {lanes.map((lane) => (
            <RevealItem
              key={lane.lane}
              className={`flex h-full flex-col justify-between rounded-2xl border ${line} bg-white p-[27px]`}
            >
              <div>
                <p className="text-[12px] font-extrabold uppercase tracking-[0.083em] text-[#4A3A66]">{lane.lane}</p>
                <h3 className="mt-1 font-heading text-[20px] font-extrabold leading-[1.25] text-[#24163A]">
                  {lane.title}
                </h3>

                <ul className="mt-3.5">
                  {lane.rows.map((r) => (
                    <li
                      key={r.action}
                      className="flex items-center justify-between gap-2 border-t border-[#ECE8E0] py-[9px]"
                    >
                      <span className="font-heading text-[14px] font-bold text-[#24163A]">{r.action}</span>
                      <StatusPill symbol={r.symbol} label={r.label} tone={r.tone} compact />
                    </li>
                  ))}
                </ul>
              </div>

              <p className="mt-4 text-[13px] leading-[1.5] text-[#5D5670]">{lane.note}</p>
            </RevealItem>
          ))}
        </RevealGroup>

        <div className="mt-10">
          <Reveal>
            <h3 className="font-heading text-[22px] font-extrabold text-[#24163A]">Three classes of visibility.</h3>
          </Reveal>

          <RevealGroup className="mt-4 grid gap-2.5 md:grid-cols-3">
            {visibilityClasses.map((vc) => (
              <RevealItem key={vc.code} className={`rounded-[14px] border ${line} ${vc.bg} p-[25px]`}>
                <p className="text-[12px] font-extrabold uppercase tracking-[0.083em] text-[#4A3A66]">{vc.code}</p>
                <h4 className="mt-2 font-heading text-[18px] font-extrabold text-[#24163A]">{vc.title}</h4>
                <p className="mt-2 text-[14.5px] leading-[1.6] text-[#4A4458]">{vc.text}</p>
              </RevealItem>
            ))}
          </RevealGroup>

          <Reveal delay={0.1}>
            <div className={`mt-4 rounded-xl border ${line} border-l-[5px] border-l-[#FDCF24] bg-white px-[27px] py-[18px]`}>
              <p className="text-[14.5px] leading-[1.6] text-[#4A4458]">
                <strong className="font-bold text-[#24163A]">Private source evidence stays private.</strong> Having a
                link to evidence is not authorization to read it. Access is checked every time.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
