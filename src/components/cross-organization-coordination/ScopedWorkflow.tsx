import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { altBg, divider, Lead, line, type PillTone, sectionPad, SectionTitle, StatusPill, wrap } from "./shared";

const contextFacts = [
  { term: "EVENT IDENTITY", detail: "Riverside Invitational (fictional)" },
  { term: "TIME", detail: "Event-local time, PDT" },
  { term: "VENUE", detail: "Northfield Arena (fictional)" },
  { term: "ACCOUNTABLE ACTOR", detail: "Competition director" },
  { term: "DECISION STATUS", detail: "Pending, approved or superseded" },
];

type Stage = {
  stage: string;
  title: string;
  actor: string;
  permission: string;
  symbol: string;
  badge: string;
  tone: PillTone;
};

const stages: Stage[] = [
  {
    stage: "STAGE 1",
    title: "Request",
    actor: "Competition organizer",
    permission: "Can request a change",
    symbol: "○",
    badge: "Pending",
    tone: "white",
  },
  {
    stage: "STAGE 2",
    title: "Validate scope",
    actor: "Venue operations",
    permission: "Can contribute input",
    symbol: "◐",
    badge: "Input recorded",
    tone: "blue",
  },
  {
    stage: "STAGE 3",
    title: "Human decision",
    actor: "Competition director",
    permission: "Can approve or reject",
    symbol: "⌛",
    badge: "Reviewed",
    tone: "yellow",
  },
  {
    stage: "STAGE 4",
    title: "Shared approved fact",
    actor: "Communications coordinator",
    permission: "Can publish to scoped recipients",
    symbol: "✓",
    badge: "Approved and published",
    tone: "green",
  },
  {
    stage: "STAGE 5",
    title: "Acknowledge, if supported",
    actor: "Club operations",
    permission: "Can acknowledge receipt",
    symbol: "✓",
    badge: "Acknowledged (optional)",
    tone: "green",
  },
];

export function ScopedWorkflow() {
  return (
    <section id="workflow" className={`scroll-mt-24 ${divider} border-b ${line} bg-white ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[780px]">
          <SectionTitle>A scoped workflow.</SectionTitle>
          <Lead className="mt-3.5">
            One shared operating context, and five handoff stages that never collapse into each other. A request is not
            a decision, and a decision is not an acknowledgment.
          </Lead>
        </Reveal>

        <div className="mt-9">
          <Reveal>
            <h3 className="text-[13px] font-extrabold uppercase tracking-[0.077em] text-[#4A3A66]">
              SHARED OPERATING CONTEXT
            </h3>
          </Reveal>

          <RevealGroup className="mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
            {contextFacts.map((item) => (
              <RevealItem key={item.term} className={`rounded-xl border ${line} ${altBg} px-[17px] py-[15px]`}>
                <p className="text-[11px] font-bold uppercase tracking-[0.045em] text-[#5D5670]">{item.term}</p>
                <p className="mt-1 font-heading text-[14.5px] font-bold leading-[1.35] text-[#24163A]">{item.detail}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>

        <RevealGroup className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {stages.map((s) => (
            <RevealItem
              key={s.stage}
              className={`flex h-full flex-col justify-between rounded-[14px] border border-[#24163A] border-t-4 border-t-[#24163A] ${altBg} px-5 py-6`}
            >
              <div>
                <p className="text-[12px] font-extrabold uppercase tracking-[0.083em] text-[#4A3A66]">{s.stage}</p>
                <h3 className="mt-2 font-heading text-[18px] font-extrabold leading-[1.25] text-[#24163A]">
                  {s.title}
                </h3>
                <dl className="mt-3 space-y-1.5 text-[13.5px] leading-[1.45] text-[#4A4458]">
                  <div>
                    <dt className="inline font-bold text-[#24163A]">Actor: </dt>
                    <dd className="inline">{s.actor}</dd>
                  </div>
                  <div>
                    <dt className="inline font-bold text-[#24163A]">Permission: </dt>
                    <dd className="inline">{s.permission}</dd>
                  </div>
                </dl>
              </div>

              <div className="mt-5">
                <StatusPill symbol={s.symbol} label={s.badge} tone={s.tone} />
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
