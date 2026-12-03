import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { altBg, DarkButton, divider, Lead, line, pilotHref, sectionPad, SectionTitle, wrap } from "./shared";

const rules = [
  {
    title: "Distinct from an AI demo",
    text: "This page never offers a prompt box, model trial or AI-specific signup — only the existing shared pilot or contact route.",
  },
  {
    title: "Minimal fields only",
    text: "The shared 14-field pilot inquiry captures organization, timing and need — nothing sensitive.",
  },
  {
    title: "No sensitive upload",
    text: "Never submit athlete, medical, safeguarding, identity or access-credential information through a public form.",
  },
  {
    title: "Reviewed, not automated",
    text: "A named function reviews and routes every question; there is no automatic approval or AI-generated reply.",
  },
];

export function ScopedQuestion() {
  return (
    <section className={`${altBg} ${divider} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[780px]">
          <SectionTitle className="max-w-[740px]">Ask a scoped question — never an AI demo.</SectionTitle>
          <Lead className="mt-4">
            A technology-governance question stays minimal and is reviewed by a named function. It is never a prompt
            box, a model trial or a self-service appeal.
          </Lead>
        </Reveal>

        <RevealGroup className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {rules.map((r) => (
            <RevealItem
              key={r.title}
              className={`h-full rounded-xl border ${line} bg-white px-6 py-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-24px_rgba(29,20,51,0.35)]`}
            >
              <h3 className="font-heading text-[15px] font-semibold text-ink">{r.title}</h3>
              <p className="mt-2.5 text-[13px] leading-[1.6] text-ink-muted">{r.text}</p>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal delay={0.2} className="mt-7">
          <DarkButton href={pilotHref}>Scope a Pilot</DarkButton>
        </Reveal>
      </div>
    </section>
  );
}
