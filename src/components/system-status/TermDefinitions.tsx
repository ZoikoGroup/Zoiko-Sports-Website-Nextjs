import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { altBg, Lead, line, sectionPad, SectionTitle, wrap } from "./shared";

const terms = [
  {
    term: "Operational",
    meaning: "A state shown only for verified monitored components within a signed freshness window.",
    notClaimed: "a guarantee of uninterrupted service or an SLA.",
  },
  {
    term: "Degraded",
    meaning: "A proposed state where an approved check reports reduced, not absent, behavior.",
    notClaimed: "a full outage or a guaranteed recovery time.",
  },
  {
    term: "Unknown",
    meaning: "The default state when evidence is missing, stale or unauthenticated.",
    notClaimed: "proof that a component is working or unavailable.",
  },
  {
    term: "Stale",
    meaning: "Last known observation exceeds the approved freshness policy.",
    notClaimed: "a currently healthy reading.",
  },
  {
    term: "Not monitored",
    meaning: "Explicitly out of monitoring coverage, disclosed rather than hidden.",
    notClaimed: "counted toward any uptime or rollup figure.",
  },
  {
    term: "Incident",
    meaning: "A reviewed, human-published account of an approved service disruption.",
    notClaimed: "an unreviewed internal alert or draft note.",
  },
  {
    term: "Maintenance",
    meaning: "Planned work with its own scheduled window, distinct from an incident.",
    notClaimed: "an unplanned outage or a service guarantee.",
  },
  {
    term: "Observation",
    meaning: "A timestamped, sourced measurement behind any proposed status value.",
    notClaimed: "a guess, cached assumption, or unmonitored default.",
  },
];

export function TermDefinitions() {
  return (
    <section className={`${altBg} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[780px]">
          <SectionTitle>Direct answer: what each status term would mean.</SectionTitle>
          <Lead className="mt-3.5">
            A proposed status model separates observation, state and human decision. Each term below has a proposed
            meaning and a forbidden implied claim.
          </Lead>
        </Reveal>

        <RevealGroup className="mt-8 grid gap-1 sm:grid-cols-2 lg:grid-cols-4">
          {terms.map((t) => (
            <RevealItem
              key={t.term}
              className="flex h-full flex-col border border-[#FDCF24]/70 border-t-[2.4px] border-t-[#FDCF24] bg-[#F6F5F0] px-5 py-6 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_18px_40px_-24px_rgba(29,20,51,0.35)]"
            >
              <h3 className="font-heading text-[15px] font-extrabold text-[#24163A]">{t.term}</h3>
              <p className="mt-2 flex-1 text-[13px] leading-[1.5] text-ink-muted">{t.meaning}</p>
              <p className={`mt-3 border-t ${line} pt-2 text-[12px] italic leading-[1.5] text-[#9C96A8]`}>
                Not claimed: {t.notClaimed}
              </p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
