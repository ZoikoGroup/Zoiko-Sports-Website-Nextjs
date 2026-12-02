import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { askHref, cream, DarkButton, divider, Lead, line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

const rules = [
  {
    title: "Distinct from a rights request",
    text: "A governance scoping question never doubles as a formal access, correction or deletion request under applicable law.",
  },
  {
    title: "Minimal fields only",
    text: "The shared 14-field pilot inquiry captures organization, timing and need — nothing sensitive.",
  },
  {
    title: "No sensitive upload",
    text: "Never submit medical, athlete, safeguarding, identity or access-credential information through a public form.",
  },
];

export function ScopedQuestion() {
  return (
    <section className={`bg-white ${divider} ${sectionPad}`}>
      <div className={`${wrap} grid gap-10 lg:grid-cols-[1fr_292px] lg:gap-6`}>
        <div>
          <Reveal className="max-w-[780px]">
            <SectionTitle className="max-w-[660px]">Ask a scoped question — never a rights request.</SectionTitle>
            <Lead className="mt-4">
              A governance question stays minimal and is reviewed by a named function. It is never a self-service
              rights, export or deletion portal.
            </Lead>
          </Reveal>

          <RevealGroup className="mt-9 grid gap-6 md:grid-cols-3">
            {rules.map((r) => (
              <RevealItem
                key={r.title}
                className={`h-full rounded-xl border ${line} ${cream} px-6 py-7 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_18px_40px_-24px_rgba(29,20,51,0.35)]`}
              >
                <h3 className="font-heading text-[15px] font-semibold text-ink">{r.title}</h3>
                <p className="mt-2.5 text-[13px] leading-[1.6] text-ink-muted">{r.text}</p>
              </RevealItem>
            ))}
          </RevealGroup>

          <Reveal delay={0.2} className="mt-7">
            <DarkButton href={askHref}>Discuss Data Responsibilities</DarkButton>
          </Reveal>
        </div>

        <Reveal delay={0.15} className="mx-auto w-full max-w-[292px] lg:mx-0">
          <Photo
            src="/images/data-governance/ask-bowler-release.webp"
            alt="A ten-pin bowler in a black shirt sliding into his release in front of a tournament crowd"
            sizes="292px"
            className="aspect-[291/353] w-full"
          />
        </Reveal>
      </div>
    </section>
  );
}
