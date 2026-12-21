import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { cream, Lead, line, sectionPad, SectionTitle, wrap } from "./shared";

const steps = [
  { title: "Headline and summary", text: "A single factual H1 and dek, free of promotional or legal overstatement." },
  {
    title: "Publish and update timestamps",
    text: "Published vs updated dates shown separately; a draft date never doubles as a news date.",
  },
  {
    title: "Issuer and company attribution",
    text: "Zoiko Sports brand, Zoiko Tech Inc. issuer and any parent reference kept distinct.",
  },
  {
    title: "Body content",
    text: "Semantic headings and factual subclaims only — no invented executive or partner quote.",
  },
  {
    title: "Fact and proof disclosure",
    text: "Source and limitation stated for any metric, product claim or customer mention.",
  },
  {
    title: "Corrections and related links",
    text: "Any substantive correction date and summary, plus links to currently approved related destinations.",
  },
];

export function DetailOrder() {
  return (
    <section className={`border-b ${line} bg-white ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[760px]">
          <SectionTitle>How a single announcement reads in detail.</SectionTitle>
          <Lead className="mt-3.5">
            Every article detail follows the same order — who is making the claim stays separate from what changed, and
            limitations sit before any practical takeaway.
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
