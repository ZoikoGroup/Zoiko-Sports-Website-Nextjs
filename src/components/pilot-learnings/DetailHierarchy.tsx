import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { altBg, cream, Lead, line, sectionPad, SectionTitle, wrap } from "./shared";

const regions = [
  {
    title: "Context",
    text: "What kind of event, organizations and timeframe the observation came from — generalized where identification risk exists.",
  },
  {
    title: "Observed pattern",
    text: "What was actually noted, stated plainly and without comparator language like “best” or “most effective”.",
  },
  {
    title: "Evidence basis",
    text: "Source type, method, population and denominator — numeric claims never appear without this.",
  },
  {
    title: "Interpretation",
    text: "Editorial reading of the observation, visually separated from the evidence itself.",
  },
  {
    title: "Limitations",
    text: "Selection bias, exclusions and comparability limits, shown before any practical takeaway.",
  },
  {
    title: "Practical questions & reviewed history",
    text: "Decision questions for the reader, plus version, correction and reviewed-date history.",
  },
];

export function DetailHierarchy() {
  return (
    <section className={`border-b ${line} ${altBg} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[760px]">
          <SectionTitle>How a learning reads in detail.</SectionTitle>
          <Lead className="mt-3.5">
            Every detail page follows the same evidence hierarchy — observation stays separate from editorial
            interpretation, and limitations sit before any practical takeaway.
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
      </div>
    </section>
  );
}
