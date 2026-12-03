import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { cream, divider, Lead, sectionPad, SectionTitle, StatusPill, wrap } from "./shared";

const rules = [
  {
    title: "Scope is per-claim, not global",
    text: "Coverage would be limited to the entities, systems, versions, markets and dates named in the supporting evidence — never inherited by adjacent services.",
  },
  {
    title: "Limitations travel with the claim",
    text: "Exclusions and unknowns would be shown next to each statement, on every breakpoint — never collapsed into a distant footnote.",
  },
  {
    title: "Evidence expires",
    text: "A statement without a current owner and review date would be withdrawn automatically, not left showing a stale date.",
  },
];

export function AttestationDirectory() {
  return (
    <section className={`bg-white ${divider} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[780px]">
          <SectionTitle>Framework and attestation directory.</SectionTitle>
          <Lead className="mt-4">
            A named entry would appear here only after its evidence owner, legal scope, effective period and limitations
            are independently signed off. No entries are currently approved for public display.
          </Lead>
        </Reveal>

        {/* Dashed, empty-state panel: the directory is deliberately withheld */}
        <Reveal
          delay={0.1}
          className={`mt-9 rounded-xl border border-dashed border-[#D9D5C8] ${cream} px-6 py-8 sm:px-8`}
        >
          <StatusPill>Directory withheld — 0 of 0 approved</StatusPill>
          <p className="mt-4 max-w-[620px] text-[15px] leading-[1.6] text-ink">
            No framework, certification or attestation is currently verified, scoped and approved for publication. This
            is a deliberate default, not a missing feature — an empty directory never renders as &quot;fully
            compliant,&quot; and a planned or in-progress assessment is never shown as an achieved outcome.
          </p>
          <p className="mt-4 max-w-[620px] text-[13px] leading-[1.65] text-ink/40">
            When an entry is approved, its card will show the exact statement, covered legal entity, systems, markets,
            effective window, owner and limitations — filterable by category, never by a simple pass/fail badge.
          </p>
        </Reveal>

        <RevealGroup className="mt-8 grid md:grid-cols-3">
          {rules.map((r) => (
            <RevealItem
              key={r.title}
              className="h-full border border-t-2 border-[#24173f]/80 border-t-[#24173f] bg-white px-5 py-6 transition-colors duration-300 hover:bg-[#FAF9F5]"
            >
              <h3 className="font-heading text-[14.5px] font-semibold text-ink">{r.title}</h3>
              <p className="mt-2 text-[13px] leading-[1.6] text-ink-muted">{r.text}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
