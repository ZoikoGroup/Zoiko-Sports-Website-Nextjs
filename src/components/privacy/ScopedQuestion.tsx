import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { altBg, askHref, DarkButton, Lead, line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

const rules = [
  {
    title: "Distinct from rights requests",
    text: "A commercial or scoping question never doubles as a formal access, correction or deletion request.",
  },
  {
    title: "Minimal fields only",
    text: "The shared 14-field pilot inquiry captures organization, timing and need — nothing sensitive.",
  },
  {
    title: "No credential or sensitive upload",
    text: "Never submit medical, athlete, safeguarding, identity or access-credential information through a public form.",
  },
];

export function ScopedQuestion() {
  return (
    <section className={`${altBg} ${sectionPad}`}>
      <div className={`${wrap} grid gap-10 lg:grid-cols-[1fr_292px] lg:gap-6`}>
        <div>
          <Reveal className="max-w-[780px]">
            <SectionTitle className="max-w-[660px]">Ask a scoped question — never a rights request.</SectionTitle>
            <Lead className="mt-4">
              A privacy question stays minimal and is reviewed by a named function. It is never a self-service rights
              portal or a document drop.
            </Lead>
          </Reveal>

          <RevealGroup className="mt-9 grid gap-6 md:grid-cols-3">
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
            <DarkButton href={askHref}>Discuss Privacy Requirements</DarkButton>
          </Reveal>
        </div>

        <Reveal delay={0.15} className="mx-auto w-full max-w-[292px] lg:mx-0">
          <Photo
            src="/images/privacy/ask-gymnast-beam.webp"
            alt="A gymnast in a handstand split on the balance beam during a competition"
            sizes="292px"
            className="aspect-[292/353] w-full"
          />
        </Reveal>
      </div>
    </section>
  );
}
