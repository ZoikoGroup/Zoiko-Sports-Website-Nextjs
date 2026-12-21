import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { altBg, Lead, line, Photo, sectionPad, SectionTitle, StateBadge, wrap } from "./shared";

const scenarioMeta = [
  { term: "SCENARIO", detail: "Illustrative — fictional" },
  { term: "EVENT", detail: "Riverside Invitational" },
  { term: "EVENT TIME ZONE", detail: "America/Los_Angeles (PDT)" },
];

const steps = [
  { step: "STEP 1", title: "Request", text: "Someone asks for a change." },
  { step: "STEP 2", title: "Review", text: "The authorized role looks at it." },
  { step: "STEP 3", title: "Disposition", text: "Approved, rejected or held." },
  { step: "STEP 4", title: "Effective update", text: "The change takes effect." },
  { step: "STEP 5", title: "Follow-up", text: "Sharing, acknowledgment and review." },
];

type DecisionCard = {
  time: string;
  symbol: string;
  badge: string;
  tone: "blue" | "green";
  kicker: string;
  title: string;
  rows: { term: string; detail: string }[];
  note: string;
};

const leftCard: DecisionCard = {
  time: "12:10 PDT",
  symbol: "◐",
  badge: "Requested",
  tone: "blue",
  kicker: "REQUEST",
  title: "Start-time shift requested",
  rows: [
    { term: "REQUESTER", detail: "Venue Operations" },
    { term: "REASON", detail: "Entry backlog persists after equipment recovery" },
    { term: "REQUESTED", detail: "Move the start later" },
  ],
  note: "A request exists. It is not yet an approved start-time change.",
};

const rightCard: DecisionCard = {
  time: "12:15 PDT",
  symbol: "✓",
  badge: "Approved",
  tone: "green",
  kicker: "OUTCOME",
  title: "Start moved 12:15 → 12:25",
  rows: [
    { term: "APPROVED BY", detail: "Competition Director" },
    { term: "PREVIOUS START", detail: "12:15 PDT" },
    { term: "NEW START", detail: "12:25 PDT, effective" },
  ],
  note: "The record keeps the previous and new start, the approving role, the basis and the effective state.",
};

const summaryTimes = [
  {
    label: "PREVIOUS SCHEDULED START",
    time: "12:15 PDT",
    caption: "Kept in the record, not overwritten.",
    emphasized: false,
  },
  {
    label: "NEW SCHEDULED START (EFFECTIVE)",
    time: "12:25 PDT",
    caption: "Effective after the authorized approval.",
    emphasized: true,
  },
];

function WorkedExampleCard({ card }: { card: DecisionCard }) {
  return (
    <div className={`flex h-full flex-col justify-between rounded-2xl border ${line} bg-white p-[27px]`}>
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <span className="font-heading text-[15px] font-extrabold text-[#4A3A66]">{card.time}</span>
          <StateBadge symbol={card.symbol} label={card.badge} tone={card.tone} />
        </div>

        <p className="mt-4 text-[12px] font-extrabold uppercase tracking-[0.083em] text-[#5D5670]">{card.kicker}</p>
        <h3 className="mt-2 font-heading text-[20px] font-extrabold leading-[1.3] text-[#24163A]">{card.title}</h3>

        <dl className="mt-4 space-y-2">
          {card.rows.map((row) => (
            <div
              key={row.term}
              className="grid grid-cols-[120px_1fr] items-baseline gap-2.5 border-t border-[#ECE8E0] pt-2"
            >
              <dt className="text-[11.5px] font-bold uppercase tracking-[0.035em] text-[#5D5670]">{row.term}</dt>
              <dd className="text-[14px] leading-[1.45] text-[#24163A]">{row.detail}</dd>
            </div>
          ))}
        </dl>
      </div>

      <p className="mt-5 text-[13px] leading-[1.5] text-[#5D5670]">{card.note}</p>
    </div>
  );
}

export function DecisionFlow() {
  return (
    <section id="example" className={`scroll-mt-24 ${altBg} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal>
          <div className="flex flex-wrap items-center gap-3 rounded-xl bg-[#FDCF24] px-5 py-3.5 text-[#24163A]">
            <strong className="font-heading text-[14px] font-bold">
              Illustrative fictional workflow — not live customer data.
            </strong>
            <span className="text-[13.5px]">Sample records for design interpretation only.</span>
          </div>

          <div className="mt-4 grid gap-2.5 md:grid-cols-3">
            {scenarioMeta.map((m) => (
              <div key={m.term} className={`rounded-xl border ${line} bg-white px-[19px] py-[17px]`}>
                <p className="text-[11px] font-bold uppercase tracking-[0.045em] text-[#5D5670]">{m.term}</p>
                <p className="mt-0.5 font-heading text-[14.5px] font-bold leading-[1.4] text-[#24163A]">{m.detail}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal className="mt-10 max-w-[780px]">
          <SectionTitle>How a decision moves.</SectionTitle>
          <Lead className="mt-3.5">
            An event change may need an authorized decision and a contextual record. The cards below show how one
            illustrative change could be handled.
          </Lead>
        </Reveal>

        <RevealGroup className="mt-8 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((s) => (
            <RevealItem
              key={s.step}
              className="flex flex-col rounded-xl border border-[#24163A] border-t-4 border-t-[#24163A] bg-white px-[19px] py-5"
            >
              <span className="text-[11.5px] font-extrabold uppercase tracking-[0.087em] text-[#4A3A66]">
                {s.step}
              </span>
              <h3 className="mt-1.5 font-heading text-[16px] font-extrabold text-[#24163A]">{s.title}</h3>
              <p className="mt-1.5 text-[13px] leading-[1.5] text-[#5D5670]">{s.text}</p>
            </RevealItem>
          ))}
        </RevealGroup>

        <div className="mt-8 grid gap-5 lg:grid-cols-3 lg:items-stretch">
          <Reveal>
            <WorkedExampleCard card={leftCard} />
          </Reveal>

          <Reveal delay={0.08} className="min-h-[300px]">
            <Photo
              src="/images/decisions-records/timeline-javelin-windup.webp"
              alt="An athlete in an orange uniform preparing to throw a javelin on a track runway"
              sizes="(min-width: 1024px) 400px, 95vw"
              imgClassName="object-center"
              className={`h-full min-h-[333px] w-full border ${line}`}
            />
          </Reveal>

          <Reveal delay={0.14}>
            <WorkedExampleCard card={rightCard} />
          </Reveal>
        </div>

        <RevealGroup className="mt-8 grid gap-2.5 md:grid-cols-2">
          {summaryTimes.map((item) => (
            <RevealItem
              key={item.label}
              className={`rounded-[14px] border bg-white px-6 py-[22px] ${
                item.emphasized ? "border-[#24163A]" : line
              }`}
            >
              <p className="text-[11.5px] font-bold uppercase tracking-[0.043em] text-[#5D5670]">{item.label}</p>
              <p className="mt-1.5 font-heading text-[26px] font-extrabold text-[#24163A]">{item.time}</p>
              <p className="mt-1.5 text-[13px] text-[#5D5670]">{item.caption}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
