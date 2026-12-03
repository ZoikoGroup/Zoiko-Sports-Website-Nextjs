import { Reveal } from "@/components/ui/Reveal";
import { cream, Label, Lead, line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

const inScope = [
  "The organization / event / role / record / action boundary intended to govern access.",
  "How responsibility for a record contributed by more than one organization is intended to work.",
  "The difference between a sporting or safety decision and a software record of that decision.",
  "A controlled path to ask a scoped data-governance question without submitting sensitive material.",
];

export function PageScope() {
  return (
    <section className={`bg-white ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[800px]">
          <SectionTitle>What this preview explains, and what it does not.</SectionTitle>
          <Lead className="mt-4">
            Data governance is treated as a claim register, not a marketing summary. Each statement is scoped, owned and
            dated — and anything not yet evidenced stays out of public copy rather than being implied.
          </Lead>
        </Reveal>

        <div className="mt-9 grid gap-3 lg:grid-cols-2">
          <Reveal delay={0.1} className={`rounded-xl border ${line} ${cream} px-6 py-6`}>
            <Label className="text-[10.5px]">In scope for this guide</Label>
            <ul className="mt-3">
              {inScope.map((item) => (
                <li
                  key={item}
                  className={`border-t ${line} py-3 font-heading text-[13.5px] font-semibold leading-[1.5] text-ink`}
                >
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.2} className="min-h-[260px]">
            <Photo
              src="/images/data-governance/scope-volleyball-dig.webp"
              alt="A volleyball player in a blue kit bending low with arms together to pass the ball"
              sizes="(min-width: 1024px) 614px, 95vw"
              className="h-full min-h-[260px] w-full"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
