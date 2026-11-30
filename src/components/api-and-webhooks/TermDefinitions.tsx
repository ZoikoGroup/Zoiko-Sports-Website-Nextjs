import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { cream, divider, Lead, line, sectionPad, SectionTitle, wrap } from "./shared";

const terms = [
  {
    term: "API",
    meaning: "An optional future authenticated interface for specified, authorized records and operations.",
    notClaimed: "a publicly available REST/GraphQL endpoint or supported SDK already exists.",
  },
  {
    term: "Webhook",
    meaning: "A possible future subscription-delivery mechanism for approved event types to an agreed receiver.",
    notClaimed: "arbitrary, guaranteed, instantaneous or comprehensive event publication.",
  },
  {
    term: "API response",
    meaning: "Potential technical acceptance or rejection of a request.",
    notClaimed: "the event, venue, competition or safety decision has been authorized.",
  },
  {
    term: "Delivered event",
    meaning: "A provider/receiver transport-level event, when instrumentation is verified.",
    notClaimed: "a human has read, understood or positively acknowledged the update.",
  },
  {
    term: "Event record",
    meaning: "Scoped operational state and provenance, potentially made available under a contract.",
    notClaimed: "a certified safety state, medical record, or authoritative live sports feed.",
  },
  {
    term: "Retry / replay",
    meaning: "Proposed bounded delivery recovery with explicit duplicate handling.",
    notClaimed: "exactly-once delivery, instant availability, or indefinite retention.",
  },
  {
    term: "Tenant / org scope",
    meaning: "Proposed server-verified association of caller, organization, event, role and purpose.",
    notClaimed: "a single API key may access all participating organizations.",
  },
  {
    term: "Integration assessment",
    meaning: "A commercial inquiry about technical fit and data rights.",
    notClaimed: "a free integration, accepted work order, named connector, or approved go-live date.",
  },
];

export function TermDefinitions() {
  return (
    <section className={`bg-white ${divider} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[770px]">
          <SectionTitle>Direct answer: what each term means here.</SectionTitle>
          <Lead className="mt-4">
            An API or webhook is considered only when the data, purpose, parties, authority, security and support
            model are agreed and technically validated. Each term below has a proposed meaning and a forbidden implied
            claim.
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
