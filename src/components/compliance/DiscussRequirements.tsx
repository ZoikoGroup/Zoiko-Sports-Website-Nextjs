import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { altBg, askHref, DarkButton, Lead, line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

const rules = [
  {
    title: "No credential or file intake",
    text: "Never submit passwords, audit reports, policy attestations or confidential evidence through a public form.",
  },
  {
    title: "Minimal fields only",
    text: "A scoped inquiry captures organization, question category and contact — nothing more.",
  },
  {
    title: "Reviewed by a named owner",
    text: "A human reviewer triages and routes every request; there is no automated certification lookup or delivery.",
  },
];

export function DiscussRequirements() {
  return (
    <section className={`${altBg} ${sectionPad}`}>
      <div className={`${wrap} grid gap-10 lg:grid-cols-[1fr_292px] lg:gap-6`}>
        <div>
          <Reveal className="max-w-[780px]">
            <SectionTitle className="max-w-[700px]">Discuss assurance requirements — never upload evidence here.</SectionTitle>
            <Lead className="mt-4">
              A diligence request stays minimal, routes to a named reviewer and does not promise report access, a
              specific certification or a response time. It is never a public document library or a credential intake
              form.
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
            <DarkButton href={askHref}>Discuss Assurance Requirements</DarkButton>
          </Reveal>
        </div>

        <Reveal delay={0.15} className="mx-auto w-full max-w-[292px] lg:mx-0">
          <Photo
            src="/images/compliance/discuss-baseball-pitcher.webp"
            alt="A baseball pitcher in a black and white uniform striding low as he releases a pitch"
            sizes="292px"
            className="aspect-[292/332] w-full"
          />
        </Reveal>
      </div>
    </section>
  );
}
