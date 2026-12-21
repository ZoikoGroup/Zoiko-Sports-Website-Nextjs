import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { cream, Lead, line, sectionPad, SectionTitle, wrap } from "./shared";

const steps = [
  { title: "What changed", text: "A concise, outcome-focused summary verified against actual released-surface evidence." },
  {
    title: "Who can use it",
    text: "Audience, market and rollout scope stated plainly — coarse categories only, never a tenant list.",
  },
  {
    title: "Availability and required action",
    text: "Whether the reader must do anything, with reviewed, never-forced instructions.",
  },
  {
    title: "What did not change",
    text: "Explicitly scoped boundaries so a reader never over-infers the extent of a release.",
  },
  {
    title: "Known limitations",
    text: "Safe, verified constraints — sensitive incident or vulnerability detail never appears here.",
  },
  {
    title: "Related guides and correction history",
    text: "Links to current, live guides only, plus any dated correction or supersession notice.",
  },
];

export function DetailOrder() {
  return (
    <section className={`border-b ${line} bg-white ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[760px]">
          <SectionTitle>How a single release note reads in detail.</SectionTitle>
          <Lead className="mt-3.5">
            Every detail page follows the same order — what changed stays separate from who can use it, and limitations
            sit before any practical takeaway.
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
      </div>
    </section>
  );
}
