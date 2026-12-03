import { Reveal } from "@/components/ui/Reveal";
import { cream, Label, Lead, line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

const inScope = [
  "The distinction between human decision authority and any future AI assistance or automation.",
  "How assistance, rules-based automation and consequential automated decisions would be defined and labeled, if ever released.",
  "What evidence a future use-case, evaluation or provider disclosure would need before publication.",
  "A controlled path to ask a scoped technology question without submitting sensitive material.",
];

export function PageScope() {
  return (
    <section className={`bg-white ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[800px]">
          <SectionTitle>What this preview explains, and what it does not.</SectionTitle>
          <Lead className="mt-4">
            Responsible Technology is treated as a conditional governance framework, not a product announcement.
            References to models, evaluations, review consoles or oversight tooling in this guide are proposed design
            requirements, conditional on later scoping and independent evidence — never a statement that they exist
            today.
          </Lead>
        </Reveal>

        <div className="mt-9 grid gap-3 lg:grid-cols-2 lg:gap-0">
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
              src="/images/responsible-technology/scope-baseball-batter.webp"
              alt="A baseball batter in a red helmet and grey number 17 uniform waiting for the pitch in a packed stadium"
              sizes="(min-width: 1024px) 620px, 95vw"
              className="h-full min-h-[260px] w-full"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
