import { Reveal } from "@/components/ui/Reveal";
import { altBg, Lead, line, Photo, sectionPad, SectionTitle, StateBadge, wrap } from "./shared";

const scenarioMeta = [
  { term: "SCENARIO", detail: "Fictional sample event" },
  { term: "TIME ZONE", detail: "Pacific time (PDT), sample only" },
  { term: "VENUE ROLE", detail: "Venue Operations" },
  { term: "ORGANIZER ROLE", detail: "Competition Director" },
];

type TimelineRecord = {
  time: string;
  symbol: string;
  badge: string;
  tone: "peach" | "blue" | "green";
  title: string;
  record: string;
  actor: string;
  notMeaning: string;
  gridClass: string;
};

const records: TimelineRecord[] = [
  {
    time: "11:52 PDT",
    symbol: "▲",
    badge: "Active",
    tone: "peach",
    title: "Turnstile 4 goes offline",
    record: "Exception EX-104 created and assigned.",
    actor: "Venue Operations is assigned as owner.",
    notMeaning: "No decision about the start time has been made.",
    gridClass: "lg:col-start-1 lg:row-start-1",
  },
  {
    time: "12:10 PDT",
    symbol: "◐",
    badge: "Impact open",
    tone: "blue",
    title: "Entry backlog remains",
    record: "Exception EX-105 created for the backlog, with a delay requested.",
    actor: "Venue Operations owns EX-105.",
    notMeaning: "A requested delay is not an approved one.",
    gridClass: "lg:col-start-3 lg:row-start-1",
  },
  {
    time: "12:15 PDT",
    symbol: "✓",
    badge: "Approved",
    tone: "green",
    title: "Start moved from 12:15 to 12:25",
    record: "Change recorded with its reason, the previous time and the new time.",
    actor: "Approved by the Competition Director.",
    notMeaning: "Approval does not mean the people affected have seen the change.",
    gridClass: "lg:col-start-1 lg:row-start-2",
  },
  {
    time: "12:18 PDT",
    symbol: "✓",
    badge: "Recorded",
    tone: "green",
    title: "Acknowledgment received",
    record: "The stewarding lead’s acknowledgment is recorded.",
    actor: "Stewarding lead.",
    notMeaning: "It is not assumed that every audience will always acknowledge.",
    gridClass: "lg:col-start-3 lg:row-start-2",
  },
];

export function EventTimeline() {
  return (
    <section id="example" className={`scroll-mt-24 ${altBg} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal>
          <div className="flex flex-wrap items-center gap-3 rounded-xl bg-[#FDCF24] px-5 py-3.5 text-[#24163A]">
            <strong className="font-heading text-[14px] font-bold">
              Illustrative workflow — fictional event and sample data.
            </strong>
            <span className="text-[13.5px]">Nothing below is live telemetry or a real customer record.</span>
          </div>

          <div className="mt-5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {scenarioMeta.map((m) => (
              <div key={m.term} className={`rounded-xl border ${line} bg-white px-[19px] py-[17px]`}>
                <p className="text-[11px] font-bold uppercase tracking-[0.045em] text-ink-muted">{m.term}</p>
                <p className="mt-0.5 font-heading text-[14.5px] font-bold leading-[1.4] text-[#24163A]">
                  {m.detail}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal className="mt-10 max-w-[780px]">
          <SectionTitle>One afternoon, six records.</SectionTitle>
          <Lead className="mt-3.5">
            A broken turnstile is restored, but the entry backlog it caused is a separate matter that needs its own
            owner and a separate decision. Each step below keeps what happened apart from what it meant.
          </Lead>
        </Reveal>

        <div className="mt-9 grid gap-5 lg:grid-cols-3 lg:grid-rows-2">
          {records.map((r, i) => (
            <Reveal
              key={r.time}
              delay={i * 0.06}
              className={`${r.gridClass} flex flex-col justify-between rounded-2xl border ${line} bg-white p-6`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2.5">
                  <span className="font-heading text-[15px] font-extrabold text-[#4A3A66]">{r.time}</span>
                  <StateBadge symbol={r.symbol} label={r.badge} tone={r.tone} />
                </div>

                <h3 className="mt-3.5 font-heading text-[19px] font-extrabold leading-[1.3] text-[#24163A]">
                  {r.title}
                </h3>

                <dl className="mt-3 space-y-2">
                  <div>
                    <dt className="text-[11px] font-bold uppercase tracking-[0.045em] text-ink-muted">RECORD</dt>
                    <dd className="text-[14.5px] leading-[1.5] text-[#24163A]">{r.record}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-bold uppercase tracking-[0.045em] text-ink-muted">ACTOR</dt>
                    <dd className="text-[14.5px] leading-[1.5] text-[#24163A]">{r.actor}</dd>
                  </div>
                </dl>
              </div>

              <p className="mt-4 border-t border-[#ECE8E0] pt-2.5 text-[13.5px] leading-[1.55] text-[#4A4458]">
                <strong className="font-bold text-[#4A4458]">What it does not mean:</strong> {r.notMeaning}
              </p>
            </Reveal>
          ))}

          <Reveal
            delay={0.1}
            className="min-h-[340px] lg:col-start-2 lg:row-start-1 lg:row-span-2"
          >
            <Photo
              src="/images/event-operations/timeline-baseball-pitcher-delivery.webp"
              alt="A baseball pitcher in a grey uniform delivering a pitch from the mound"
              sizes="(min-width: 1024px) 400px, 95vw"
              imgClassName="object-center"
              className={`h-full min-h-[340px] w-full border ${line}`}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
