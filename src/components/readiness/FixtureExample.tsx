import { Reveal } from "@/components/ui/Reveal";
import { cream, Label, Lead, line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

/** Each status pairs a word with a symbol, so meaning never rests on colour alone. */
const statuses = {
  notStarted: { label: "Not started", symbol: "○", tone: "border-[#24163A] bg-white" },
  inProgress: { label: "In progress", symbol: "▌", tone: "border-[#4A5BB0] bg-[#E7EBFA]" },
  awaiting: { label: "Awaiting evidence", symbol: "⌛", tone: "border-[#C9A227] bg-[#FDF2C9]" },
  attention: { label: "Needs attention", symbol: "▲", tone: "border-[#D98A4E] bg-[#FCE6D5]" },
  blocked: { label: "Blocked", symbol: "✕", tone: "border-[#C95A5A] bg-[#F9DEDE]" },
  verified: { label: "Verified", symbol: "✓", tone: "border-[#5A9E6B] bg-[#DFF2E4]" },
  na: { label: "N/A", symbol: "-", tone: "border-[#8D877A] bg-[#EFECE6]" },
  unknown: { label: "Unknown", symbol: "?", tone: "border-[#6E5FA8] bg-[#E6E2F3]" },
} as const;

type StatusKey = keyof typeof statuses;

function StatusChip({ status, label, size = "md" }: { status: StatusKey; label?: string; size?: "sm" | "md" }) {
  const s = statuses[status];
  const sizing = size === "sm" ? "gap-1.5 px-2.5 py-[3px] text-[12px]" : "gap-2 px-3.5 py-1.5 text-[13.5px]";
  return (
    <span className={`inline-flex items-center rounded-full border font-bold text-[#24163A] ${s.tone} ${sizing}`}>
      <span aria-hidden className="text-[0.85em] leading-none">
        {s.symbol}
      </span>
      {label ?? s.label}
    </span>
  );
}

const checks: { status: StatusKey; statusLabel?: string; title: string; owner: string; readAs: string }[] = [
  {
    status: "awaiting",
    title: "Venue access window confirmed",
    owner: "Venue operations; depends on the fixture start time",
    readAs: "An owner report is not verification until the evidence has been reviewed.",
  },
  {
    status: "verified",
    statusLabel: "Verified (fictional)",
    title: "Equipment inventory checked",
    owner: "Equipment lead; signed checklist",
    readAs: "One item only. It is not venue certification.",
  },
  {
    status: "attention",
    title: "Staff briefing coverage",
    owner: "Venue team; rota update",
    readAs: "Follow-up is required. It does not automatically block the event.",
  },
  {
    status: "notStarted",
    title: "Communications channel test",
    owner: "Event controller; service provider",
    readAs: "No alert delivery capability is implied.",
  },
  {
    status: "unknown",
    title: "Emergency plan review",
    owner: "Appropriate venue authority",
    readAs: "Product status never substitutes for a mandated process.",
  },
  {
    status: "blocked",
    title: "Venue access signage",
    owner: "Venue team; depends on the access plan",
    readAs: "A blocker needs a named, accountable review.",
  },
];

const domains = [
  { title: "Venue access", text: "Access windows, signage and entry gates." },
  { title: "Equipment", text: "Inventory and equipment checklists." },
  { title: "Personnel", text: "Staff briefings, rotas and officials’ arrival." },
  { title: "Event communications", text: "Channel tests and contact lists." },
  { title: "Medical coordination", text: "Coordination steps owned by the right authority." },
];

const cardHover = "transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_36px_-22px_rgba(36,22,58,0.4)]";

export function FixtureExample() {
  return (
    <section className={sectionPad}>
      <div className={wrap}>
        <Reveal className="max-w-[760px]">
          <span className="inline-flex items-center rounded-full bg-[#FDCF24] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.06em] text-[#24163A]">
            Fictional example — not live product data
          </span>
          <SectionTitle className="mt-5">What readiness looks like for one fixture.</SectionTitle>
          <Lead className="mt-4">Illustrative scenario — a fictional example, not live product data.</Lead>
        </Reveal>

        <Reveal delay={0.08} className={`mt-9 rounded-[14px] border ${line} ${cream} px-6 py-6`}>
          <Label className="text-[11.5px]">Fictional fixture</Label>
          <p className="mt-2 font-heading text-[20px] font-bold text-[#24163A]">Northfield Cup — Fixture B17</p>
          <p className="mt-2 text-[14px] text-[#4A4458]">
            Sample date: Saturday, 14 March · 15:00 local time (static sample, invented for this page)
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-11">
          <h3 className="font-heading text-[17px] font-bold text-[#24163A]">Status glossary</h3>
          <ul className="mt-4 flex flex-wrap gap-2.5">
            {(Object.keys(statuses) as StatusKey[]).map((k) => (
              <li key={k}>
                <StatusChip status={k} />
              </li>
            ))}
          </ul>
          <p className="mt-4 max-w-[740px] text-[13.5px] leading-[1.6] text-[#4A4458]">
            Every status is a word and a symbol, never color alone. There is deliberately no single “percent ready”
            figure: unknown, blocked and awaiting-evidence states carry different consequences.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {checks.map((c, i) => (
            <Reveal
              key={c.title}
              delay={(i % 3) * 0.08}
              className={`flex h-full flex-col rounded-[14px] border ${line} ${cream} p-5 ${cardHover} ${
                i >= 3 ? "lg:row-start-2" : "lg:row-start-1"
              }`}
            >
              <div>
                <StatusChip status={c.status} label={c.statusLabel} size="sm" />
              </div>
              <h4 className="mt-4 font-heading text-[16.5px] font-bold leading-[1.3] text-[#24163A]">{c.title}</h4>
              <Label className="mt-3 text-[11px]">Owner / Dependency</Label>
              <p className="mt-1 text-[14px] leading-[1.35] text-[#24163A]">{c.owner}</p>
              <p className={`mt-4 border-t ${line} pt-4 text-[13.5px] leading-[1.55] text-[#4A4458]`}>
                <strong className="font-bold text-[#24163A]">Read it as:</strong> {c.readAs}
              </p>
            </Reveal>
          ))}

          <Reveal delay={0.2} className="sm:col-span-2 lg:col-span-1 lg:col-start-4 lg:row-span-2 lg:row-start-1">
            <Photo
              src="/images/readiness/fixture-tennis-player-backhand-green-court.webp"
              alt="A tennis player in a cream vest and red shorts winding up a two-handed backhand on a green court"
              sizes="(min-width: 1024px) 296px, 90vw"
              className="mx-auto aspect-[296/491] w-full max-w-[296px] lg:aspect-auto lg:h-full lg:max-w-none"
              imgClassName="object-top"
            />
          </Reveal>
        </div>

        <Reveal className="mt-10">
          <h3 className="font-heading text-[17px] font-bold text-[#24163A]">Checks are grouped by domain</h3>
          <ul className="mt-4 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
            {domains.map((d) => (
              <li
                key={d.title}
                className={`rounded-[12px] border ${line} bg-white px-5 py-5 transition-shadow duration-300 hover:shadow-[0_14px_30px_-20px_rgba(36,22,58,0.35)]`}
              >
                <p className="font-heading text-[15px] font-bold text-[#24163A]">{d.title}</p>
                <p className="mt-2 text-[13.5px] leading-[1.5] text-[#4A4458]">{d.text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[13px] text-[#4A4458]">Examples are illustrative. None of them is proof of a safety sign-off.</p>
        </Reveal>
      </div>
    </section>
  );
}
