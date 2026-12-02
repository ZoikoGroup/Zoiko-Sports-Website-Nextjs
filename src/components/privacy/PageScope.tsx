import { Reveal } from "@/components/ui/Reveal";
import { cream, Label, Lead, line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

const inScope = [
  "The data-handling questions a privacy or procurement reviewer typically asks about.",
  "How this guide differs from, and never substitutes for, the binding Privacy Policy.",
  "The organization / event / role / record / action boundary that governs access, by design.",
  "A controlled path to ask a scoped privacy question without submitting sensitive material.",
];

export function PageScope() {
  return (
    <section className={`bg-white ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[800px]">
          <SectionTitle>What this page explains, and what it does not.</SectionTitle>
          <Lead className="mt-4">
            Privacy is treated as a claim register, not a marketing summary of a legal notice. Each statement is
            scoped, owned and dated — and anything not yet evidenced stays out of public copy rather than being implied.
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
              src="/images/privacy/scope-tennis-backhand.webp"
              alt="A tennis player in a white cap tracking the ball as he lines up a two-handed backhand"
              sizes="(min-width: 1024px) 620px, 95vw"
              className="h-full min-h-[260px] w-full"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
