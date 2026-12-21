import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { cream, Lead, line, sectionPad, SectionTitle, wrap } from "./shared";

const steps = [
  {
    title: "Drafted",
    text: "A content owner authors a resource with task, audience and type tagged for review.",
  },
  {
    title: "Reviewed",
    text: "An editorial, product or legal reviewer checks claims against current evidence — the draft stays private throughout.",
  },
  {
    title: "Rights confirmed",
    text: "Any customer reference, image or quoted result requires signed usage rights before it can proceed.",
  },
  {
    title: "Approved or held",
    text: "A named reviewer records approval, a hold or a rejection; no default publishes a resource.",
  },
  {
    title: "Published or withdrawn",
    text: "A live resource carries an owner and review date; an invalidated resource is purged from cards, search and related links the same day.",
  },
];

export function PublicationSequence() {
  return (
    <section className={`border-y ${line} bg-white ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[760px]">
          <SectionTitle>Draft → review → rights → approval → publication.</SectionTitle>
          <Lead className="mt-3.5">
            Every resource — a guide, an insight, a customer story or a release note — passes the same accountable
            sequence before it can appear publicly.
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
