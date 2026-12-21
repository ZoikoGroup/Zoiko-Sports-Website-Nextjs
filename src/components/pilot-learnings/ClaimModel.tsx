import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { cream, Lead, line, sectionPad, SectionTitle, wrap } from "./shared";

const steps = [
  {
    title: "Source collected",
    text: "An evidence owner links the observation to a source artifact, cohort and observation window.",
  },
  {
    title: "Rights and privacy reviewed",
    text: "Legal confirms publication rights; Privacy checks for re-identification and unsafe facet intersections.",
  },
  {
    title: "Independently reviewed",
    text: "A method reviewer distinct from the author checks cohort definitions, bias and limitations.",
  },
  {
    title: "C10 evidence approved",
    text: "Any numeric claim requires numerator, denominator, period and method before it can be shown.",
  },
  {
    title: "Published with an owner",
    text: "Each learning carries a reviewed date and owner; a stale or disputed claim is held automatically.",
  },
];

const claimTypes = [
  { title: "Observed", text: "Noted directly by the delivery or evaluation team; not independently measured." },
  { title: "Qualitative", text: "A described pattern without a numeric claim attached." },
  { title: "Hypothesis", text: "An editorial reading offered for consideration, explicitly not a measured result." },
  {
    title: "Simulation",
    text: "An internal illustrative specimen, marked synthetic and never published as evaluation evidence.",
  },
];

export function ClaimModel() {
  return (
    <section id="claim-model" className={`scroll-mt-24 border-b ${line} bg-white ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[760px]">
          <SectionTitle>How an observation earns its place on this page.</SectionTitle>
          <Lead className="mt-3.5">
            Every statement — qualitative or numeric — carries provenance and a denominator. Where evidence or rights
            are incomplete, the claim is withheld rather than rounded up or implied.
          </Lead>
        </Reveal>

        <RevealGroup className={`mt-8 overflow-hidden rounded-2xl border ${line} ${cream}`}>
          {steps.map((s, i) => (
            <RevealItem
              key={s.title}
              className={`group flex gap-4 px-6 py-[18px] transition-colors duration-300 hover:bg-white ${
                i > 0 ? "border-t border-[#ECE8E0]" : ""
              }`}
            >
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#24163A] text-[12px] font-bold text-[#FDCF24] transition-transform duration-300 group-hover:scale-110">
                {i + 1}
              </span>
              <div>
                <h3 className="font-heading text-[14.5px] font-bold text-[#24163A]">{s.title}</h3>
                <p className="mt-0.5 text-[13.5px] leading-[1.5] text-ink-muted">{s.text}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>

        <RevealGroup className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {claimTypes.map((c) => (
            <RevealItem
              key={c.title}
              className={`h-full rounded-[14px] border ${line} bg-white px-[18px] py-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-24px_rgba(29,20,51,0.35)]`}
            >
              <h3 className="font-heading text-[14px] font-bold text-[#24163A]">{c.title}</h3>
              <p className="mt-1.5 text-[13px] leading-[1.5] text-ink-muted">{c.text}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
