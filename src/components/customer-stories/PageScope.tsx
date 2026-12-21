import { Reveal } from "@/components/ui/Reveal";
import { cream, Label, Lead, line, Photo, sectionPad, wrap } from "./shared";

const inScope = [
  "How a decision-maker can tell who authorized a story, what was scoped, and what evidence supports each claim.",
  "The facets, sort order and card fields a verified story will expose once published.",
  "The release-mode lifecycle (withheld, curated, expanded, stale, withdrawn) that governs every story atomically.",
  "Where this page ends and the Resource Center, FAQs, Trust Overview and Pilot flow begin.",
];

export function PageScope() {
  return (
    <section className={`border-b ${line} bg-white ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[760px]">
          <h2 className="text-[clamp(1.75rem,3vw,2rem)] font-extrabold leading-[1.2] tracking-tight text-[#24163A]">
            What this page explains, and what it does not.
          </h2>
          <Lead className="mt-3.5">
            Every story is treated as a claim with an owner, not a marketing asset. A decision-maker should be able to
            tell who authorized publication, what was actually scoped, and what evidence — if any — backs each
            statement.
          </Lead>
        </Reveal>

        <div className="mt-9 grid gap-3 lg:grid-cols-[1fr_615px]">
          <Reveal delay={0.1} className={`rounded-[14px] border ${line} ${cream} p-6`}>
            <Label>In scope today</Label>
            <ul className="mt-3.5 space-y-3.5">
              {inScope.map((item) => (
                <li
                  key={item}
                  className={`border-t ${line} pt-2.5 font-heading text-[14px] font-semibold leading-[1.4] text-[#24163A]`}
                >
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.2} className={`min-h-[260px] overflow-hidden rounded-[14px] border ${line} bg-white`}>
            <Photo
              src="/images/customer-stories/scope-wrestlers-grapple-arena.webp"
              alt="Two wrestlers in headgear grappling for position in a packed arena"
              sizes="(min-width: 1024px) 615px, 95vw"
              imgClassName="object-[50%_30%]"
              className="h-full min-h-[260px] w-full rounded-none"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
