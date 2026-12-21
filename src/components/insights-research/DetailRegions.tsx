import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { cream, Lead, line, sectionPad, SectionTitle, wrap } from "./shared";

const regions = [
  { title: "Breadcrumb", text: "Home > Resources > Insights & Research > [article] — accessible navigation links." },
  { title: "H1 & lead", text: "Single research question, its scope, and the evidence level it answers at." },
  { title: "Byline & provenance", text: "Author, editor, reviewer, publisher and the publication / revision / review dates." },
  { title: "Methodology & scope", text: "Population, sample, time frame, definitions, exclusions and known bias." },
  { title: "Evidence & findings", text: "Only verified observations, with denominator, units and uncertainty shown beside each." },
  { title: "Interpretation & hypotheses", text: "Editorial judgment and forward-looking ideas, visually separated from evidence." },
  { title: "Limitations & applicability", text: "What the finding does not mean, and for which sport, region or organization." },
  {
    title: "Citations & references",
    text: "Traceable public sources; unpublished sources are labeled inaccessible, not “verified”.",
  },
  { title: "Corrections & related reading", text: "Visible revision log, plus one related, current, rights-cleared next article." },
];

export function DetailRegions() {
  return (
    <section className={`border-b ${line} bg-white ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[760px]">
          <SectionTitle>Nine regions define every article detail page.</SectionTitle>
          <Lead className="mt-3.5">
            Evidence is text-first and keyboard-usable, read in this order on desktop, tablet and mobile alike — no
            hidden methodology and no claim without a visible source.
          </Lead>
        </Reveal>

        <RevealGroup className={`mt-8 overflow-hidden rounded-2xl border ${line} ${cream}`}>
          {regions.map((r, i) => (
            <RevealItem
              key={r.title}
              className={`group flex gap-4 px-6 py-[18px] transition-colors duration-300 hover:bg-white ${
                i > 0 ? "border-t border-[#ECE8E0]" : ""
              }`}
            >
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#24163A] text-[12px] font-bold text-[#FDCF24] transition-transform duration-300 group-hover:scale-110">
                {i + 1}
              </span>
              <div>
                <h3 className="font-heading text-[14.5px] font-bold text-[#24163A]">{r.title}</h3>
                <p className="mt-0.5 text-[13.5px] leading-[1.5] text-ink-muted">{r.text}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal className="mt-8">
          <p className="text-[12.5px] leading-[1.6] text-[#9C96A8]">
            An observed finding is checked evidence — it is never read as an automatic operational or safety conclusion.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
