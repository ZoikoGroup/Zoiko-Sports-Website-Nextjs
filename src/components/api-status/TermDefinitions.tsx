import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { altBg, cream, divider, Lead, line, sectionPad, SectionTitle, wrap } from "./shared";

const terms = [
  {
    term: "Component",
    meaning: "A named, publicly released interface element whose state could be independently observed.",
    notClaimed: "an internal service, customer tenant or unreleased endpoint.",
  },
  {
    term: "Observation",
    meaning: "A timestamped, sourced measurement behind any proposed status value.",
    notClaimed: "a guess, cached assumption, or unmonitored default.",
  },
  {
    term: "Unknown",
    meaning: "The default state when evidence is missing, stale or unauthenticated.",
    notClaimed: "proof that a component is working or unavailable.",
  },
  {
    term: "Degraded",
    meaning: "A proposed state where an approved check reports reduced, not absent, behavior.",
    notClaimed: "a full outage or a guaranteed recovery time.",
  },
  {
    term: "Unavailable",
    meaning: "A proposed state for a separately approved, severe failure condition.",
    notClaimed: "a venue, competition or safety consequence.",
  },
  {
    term: "Maintenance",
    meaning: "Planned work with its own scheduled window, distinct from an incident.",
    notClaimed: "an unplanned outage or a service guarantee.",
  },
  {
    term: "Incident",
    meaning: "A reviewed, human-published account of an approved service disruption.",
    notClaimed: "an unreviewed internal alert or draft note.",
  },
  {
    term: "Event decision",
    meaning: "An authorized human action, recorded separately from any technical delivery.",
    notClaimed: "that a webhook or API response approved the decision itself.",
  },
];

export function TermDefinitions() {
  return (
    <section className={`${altBg} ${divider} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[770px]">
          <SectionTitle>Direct answer: what each status term means here.</SectionTitle>
          <Lead className="mt-4">
            A proposed status model separates observation, state and human decision. Each term below has a proposed
            meaning and a forbidden implied claim.
          </Lead>
        </Reveal>

        <RevealGroup className="mt-10 grid gap-1 sm:grid-cols-2 lg:grid-cols-4">
          {terms.map((t) => (
            <RevealItem
              key={t.term}
              className={`flex h-full flex-col border border-brand-yellow/70 border-t-2 border-t-brand-yellow ${cream} px-5 py-6 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_18px_40px_-24px_rgba(29,20,51,0.35)]`}
            >
              <h3 className="font-heading text-[15px] font-semibold text-ink">{t.term}</h3>
              <p className="mt-2.5 text-[13px] leading-[1.6] text-ink-muted">{t.meaning}</p>
              <p className={`mt-3 border-t ${line} pt-3 text-[11.5px] italic leading-[1.55] text-ink/45`}>
                Not claimed: {t.notClaimed}
              </p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
