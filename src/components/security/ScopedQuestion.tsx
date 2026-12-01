import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { altBg, askHref, DarkButton, Lead, line, sectionPad, SectionTitle, wrap } from "./shared";

const rules = [
  {
    title: "No credential or file intake",
    text: "Never submit passwords, keys, audit reports or incident files through a public form.",
  },
  {
    title: "Minimal fields only",
    text: "A scoped request captures organization, question category and contact — nothing more.",
  },
  {
    title: "Server-reviewed, not automated",
    text: "A named human owner reviews and routes every request; there is no automatic approval.",
  },
  {
    title: "Distinct outcomes",
    text: "Denied, expired, duplicate and unavailable are each handled plainly — never a silent dead end.",
  },
];

export function ScopedQuestion() {
  return (
    <section className={`${altBg} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[780px]">
          <SectionTitle className="max-w-[660px]">Ask a scoped question — never upload evidence here.</SectionTitle>
          <Lead className="mt-4">
            A diligence request stays minimal and is reviewed by a named owner. It is never a public document library
            or a credential intake form.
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
          <DarkButton href={askHref}>Ask a Security Question</DarkButton>
        </Reveal>
      </div>
    </section>
  );
}
