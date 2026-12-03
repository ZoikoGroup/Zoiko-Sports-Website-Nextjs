import { Reveal } from "@/components/ui/Reveal";
import { cream, Label, Lead, line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

const inScope = [
  "The purpose of this statement, and how website, product and document scope are kept separate.",
  "A practical way to report a barrier once a monitored, accessible channel is verified and live.",
  "Why accessibility feedback never replaces authorized venue, safety, medical or competition decisions.",
  "The WCAG 2.2 AA design target this site is built against, kept separate from any tested result.",
];

export function PageScope() {
  return (
    <section className={`bg-white ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[800px]">
          <SectionTitle>What this page explains, and what it does not.</SectionTitle>
          <Lead className="mt-4">
            Accessibility is treated as a scoped, evidence-governed statement, not a blanket assurance. Every claim on
            this page would carry a defined scope, tested surface, owner and review date — anything not yet evidenced
            stays off the page rather than being implied.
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
              src="/images/accessibility/scope-tennis-backhand.webp"
              alt="A tennis player in a cream sleeveless top drawing his racket back for a two-handed backhand"
              sizes="(min-width: 1024px) 620px, 95vw"
              className="h-full min-h-[260px] w-full"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
