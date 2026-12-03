import { Reveal } from "@/components/ui/Reveal";
import { cream, Label, Lead, line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

const inScope = [
  "How a compliance statement would be scoped, owned, dated and classified before publication.",
  "The difference between a verified outcome, a formally scoped assessment and unavailable proof.",
  "Why human authority over venue, safety and competition decisions never comes from a compliance claim.",
  "A controlled path to discuss assurance requirements without submitting sensitive material.",
];

export function PageScope() {
  return (
    <section className={`bg-white ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[800px]">
          <SectionTitle>What this page explains, and what it does not.</SectionTitle>
          <Lead className="mt-4">
            Compliance is treated as an evidence-governed claim register, not a badge wall. Each statement would carry a
            defined scope, evidence owner, approval and expiry — and anything not yet evidenced stays out of this page
            rather than being implied.
          </Lead>
        </Reveal>

        <div className="mt-9 grid gap-3 lg:grid-cols-2 lg:gap-0">
          <Reveal delay={0.1} className={`rounded-xl border ${line} ${cream} px-6 py-6`}>
            <Label className="text-[10.5px]">In scope today</Label>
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
              src="/images/compliance/scope-rugby-carry.webp"
              alt="A rugby player in a green jersey carrying the ball into contact as a defender in yellow closes in"
              sizes="(min-width: 1024px) 620px, 95vw"
              className="h-full min-h-[260px] w-full"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
