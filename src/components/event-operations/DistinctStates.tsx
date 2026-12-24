import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { altBg, Lead, line, Photo, sectionPad, SectionTitle, StateBadge, wrap } from "./shared";

const cards = [
  {
    label: "ISSUE",
    symbol: "✓",
    badge: "Restored",
    tone: "green" as const,
    text: "Turnstile 4 equipment is back. Impact is checked separately.",
  },
  {
    label: "IMPACT",
    symbol: "◐",
    badge: "Open",
    tone: "blue" as const,
    text: "The entry backlog continues after restoration.",
  },
  {
    label: "CHANGE",
    symbol: "✓",
    badge: "Approved",
    tone: "green" as const,
    text: "Authorized actor, reason and both times are recorded.",
  },
  {
    label: "AUDIENCE",
    symbol: "⌛",
    badge: "Pending / acknowledged",
    tone: "yellow" as const,
    text: "Some groups have acknowledged. One is still pending.",
  },
];

const audienceRows = [
  { group: "Officials", symbol: "✓", label: "Acknowledged", tone: "green" as const },
  { group: "Clubs", symbol: "✓", label: "Acknowledged", tone: "green" as const },
  { group: "Stewarding lead", symbol: "⌛", label: "Pending", tone: "yellow" as const },
];

export function DistinctStates() {
  return (
    <section className={`${altBg} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[780px]">
          <SectionTitle>Distinct states, never merged.</SectionTitle>
          <Lead className="mt-3.5">
            Restoring equipment does not close the impact. Approving a change does not mean everyone has seen it. The
            snapshot below is the record at 12:16.
          </Lead>
        </Reveal>

        <RevealGroup className="mt-8 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c) => (
            <RevealItem
              key={c.label}
              className={`flex h-full flex-col items-start rounded-[14px] border ${line} bg-white p-[22.8px]`}
            >
              <p className="text-[12px] font-bold uppercase tracking-[0.05em] text-ink-muted">{c.label}</p>
              <div className="mt-2.5">
                <StateBadge symbol={c.symbol} label={c.badge} tone={c.tone} />
              </div>
              <p className="mt-3 text-[13.5px] leading-[1.5] text-[#4A4458]">{c.text}</p>
            </RevealItem>
          ))}
        </RevealGroup>

        <div className="mt-6 grid gap-[18px] lg:grid-cols-2">
          <Reveal delay={0.1} className={`flex flex-col justify-between overflow-hidden rounded-2xl border ${line} bg-white`}>
            <div>
              <div className="bg-[#24163A] px-[22px] py-3.5">
                <h3 className="text-[13px] font-extrabold uppercase tracking-[0.077em] text-[#FDCF24]">
                  AUDIENCE STATUS AT 12:16
                </h3>
              </div>
              <ul>
                {audienceRows.map((row) => (
                  <li
                    key={row.group}
                    className="flex flex-wrap items-center justify-between gap-2.5 border-t border-[#ECE8E0] px-[22px] py-4"
                  >
                    <span className="font-heading text-[15px] font-bold text-[#24163A]">{row.group}</span>
                    <StateBadge symbol={row.symbol} label={row.label} tone={row.tone} />
                  </li>
                ))}
              </ul>
            </div>

            <p className="border-t border-[#ECE8E0] px-[22px] py-3.5 text-[13px] leading-[1.5] text-ink-muted">
              At 12:18 the stewarding lead’s acknowledgment is recorded. This page does not assume every audience
              always acknowledges.
            </p>
          </Reveal>

          <Reveal delay={0.15} className="min-h-[260px]">
            <Photo
              src="/images/event-operations/states-table-tennis-smash.webp"
              alt="A table tennis player in black and gold kit lunging low for an overhead smash"
              sizes="(min-width: 1024px) 611px, 95vw"
              imgClassName="object-[50%_27%]"
              className={`h-full min-h-[260px] w-full border ${line}`}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
