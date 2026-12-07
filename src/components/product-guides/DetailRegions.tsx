import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { cream, Lead, line, sectionPad, SectionTitle, wrap } from "./shared";

const regions = [
  { title: "Breadcrumb", text: "Home > Resources > Product Guides > [guide] — accessible navigation links." },
  { title: "H1 procedure", text: "Single task verb, action scope and expected result." },
  { title: "Applicability", text: "Product release/version, audience role and market the guide actually covers." },
  { title: "Prerequisites", text: "Authorized role and organization/event scope — no credential collection." },
  { title: "Numbered steps", text: "Human-readable, sequence-dependent actions with named, verified controls." },
  {
    title: "Check expected result",
    text: "What the reader should observe — not an automatic grant of operational authority.",
  },
  {
    title: "Errors & recovery",
    text: "No access, stale data, unavailable control or failed notification — owner-approved routes only.",
  },
  {
    title: "Next action",
    text: "A related, same-release, eligible guide or a safe parent fallback — no dead or gated links.",
  },
  { title: "Last reviewed / owner", text: "Guide revision vs. product release vs. reviewer date, shown distinctly." },
];

export function DetailRegions() {
  return (
    <section className={`border-y ${line} bg-white ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[760px]">
          <SectionTitle>Nine regions define every guide detail page.</SectionTitle>
          <Lead className="mt-3.5">
            Steps are text-first and keyboard-usable, read in this order on desktop, tablet and mobile alike — no
            horizontal flowchart scrolling or hover-only information.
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
            An observed step result is checked text — it is never read as an automatic operational or safety conclusion.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
