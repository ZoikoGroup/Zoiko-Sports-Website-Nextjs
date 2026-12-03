import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { altBg, divider, Lead, line, sectionPad, SectionTitle, StatusPill, wrap } from "./shared";

const categories = [
  {
    title: "Human / manual workflow",
    status: "Default today",
    text: "A person performs the task directly; software provides no automated output. This is the default across Zoiko Sports today.",
  },
  {
    title: "Rules-based automation",
    status: "Deterministic",
    text: "Fixed, auditable logic executes a defined rule — not statistical inference. Labeled as automation, never as AI.",
  },
  {
    title: "AI-assisted analysis",
    status: "Future / gated",
    text: "A model surfaces a suggestion or summary for a person to weigh. The output is not a decision and carries no authority on its own.",
  },
  {
    title: "Consequential automated decision",
    status: "Not permitted",
    text: "A model output that itself changes an event, safety or access outcome without human review. Not permitted in any current design.",
  },
];

export function TechnologyCategories() {
  return (
    <section className={`${altBg} ${divider} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[780px]">
          <SectionTitle className="max-w-[700px]">Four categories, every future claim has to pick one.</SectionTitle>
          <Lead className="mt-4">
            &quot;Automation&quot; is never silently relabeled &quot;AI,&quot; and an assist is never silently relabeled
            a decision. Each future capability would be classified here before any public copy is written.
          </Lead>
        </Reveal>

        <RevealGroup className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c) => (
            <RevealItem
              key={c.title}
              className={`h-full rounded-xl border ${line} bg-white px-6 py-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-24px_rgba(29,20,51,0.35)]`}
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-heading text-[15px] font-semibold leading-snug text-ink">{c.title}</h3>
                <StatusPill>{c.status}</StatusPill>
              </div>
              <p className="mt-2.5 text-[13.5px] leading-[1.6] text-ink-muted">{c.text}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
