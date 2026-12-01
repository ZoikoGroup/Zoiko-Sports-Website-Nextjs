import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { altBg, divider, Lead, line, sectionPad, SectionTitle, wrap } from "./shared";

const paths = [
  {
    title: "Security diligence reviewer",
    text: "Verify bounded public claims — owner, scope and review date — before raising a deeper request.",
    note: "A published statement is withdrawn the moment its evidence lapses.",
  },
  {
    title: "Venue safety / operations lead",
    text: "Understand why venue, safety and competition decisions stay with authorized people, not software.",
    note: "No interface implies a platform certified a venue safe.",
  },
  {
    title: "Privacy counsel",
    text: "Reach the binding privacy notice and see where Security prose stops and legal policy starts.",
    note: "Descriptive Security copy never substitutes for the Privacy Policy.",
  },
];

export function ReviewPaths() {
  return (
    <section className={`${altBg} ${divider} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[780px]">
          <SectionTitle>Three ways to start a review.</SectionTitle>
          <Lead className="mt-4">
            Most security questions fall into one of these tasks. Each links to the deepest currently approved detail
            — never past it.
          </Lead>
        </Reveal>

        <RevealGroup className="mt-9 grid gap-3 md:grid-cols-3">
          {paths.map((p) => (
            <RevealItem
              key={p.title}
              className={`flex h-full flex-col rounded-xl border ${line} bg-white px-6 py-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-24px_rgba(29,20,51,0.35)]`}
            >
              <h3 className="font-heading text-[16px] font-semibold text-ink">{p.title}</h3>
              <p className="mt-2.5 flex-1 text-[14px] leading-[1.6] text-ink-muted">{p.text}</p>
              <p className={`mt-5 border-t ${line} pt-4 text-[11.5px] italic leading-[1.55] text-ink/40`}>{p.note}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
