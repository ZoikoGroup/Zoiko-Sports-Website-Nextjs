import { Reveal } from "@/components/ui/Reveal";
import { cream, Label, Lead, line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

const inScope = [
  "The plain-language principle that access is scoped to organization, role and event responsibility.",
  "Where approved privacy and accessibility information currently lives.",
  "Which decisions stay with authorized people, not software.",
  "How every public trust statement is dated, owned and classified.",
];

export function PageScope() {
  return (
    <section className={`bg-white ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[800px]">
          <SectionTitle>What this page explains, and what it does not.</SectionTitle>
          <Lead className="mt-4">
            Trust is treated as a published claim register, not a marketing badge wall. Each statement is scoped,
            owned and dated — and anything not yet evidenced stays out of this page rather than being implied.
          </Lead>
        </Reveal>

        <div className="mt-9 grid gap-4 lg:grid-cols-2">
          <Reveal delay={0.1} className={`rounded-xl border ${line} ${cream} px-6 py-6`}>
            <Label className="text-[10px]">In scope today</Label>
            <ul className="mt-4">
              {inScope.map((item, i) => (
                <li
                  key={item}
                  className={`py-3 font-heading text-[13.5px] font-semibold leading-[1.5] text-ink ${
                    i < inScope.length - 1 ? `border-b ${line}` : ""
                  }`}
                >
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.2} className="min-h-[240px]">
            <Photo
              src="/images/trust-overview/scope-volleyball-serve.webp"
              alt="A volleyball player reaching up to toss the ball against a lilac backdrop"
              sizes="(min-width: 1024px) 620px, 95vw"
              className="h-full min-h-[240px] w-full"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
