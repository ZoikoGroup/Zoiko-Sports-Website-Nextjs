import { Reveal } from "@/components/ui/Reveal";
import { cream, Label, Lead, line, Photo, sectionPad, wrap } from "./shared";

const inScope = [
  "How a visitor can tell exactly what changed, who can use it, and what action, if any, is required.",
  "The filter, search and card fields an approved release note will expose once published.",
  "The five release modes (withheld, limited, expanded, held, withdrawn) that govern every note atomically.",
  "Where this page ends and System Status, API Status and Product Guides begin.",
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
            Every note is treated as a scoped claim with an owner, not a marketing changelog. A reader should be able to
            tell exactly what changed, who can use it, and what the page deliberately does not assert.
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
              src="/images/release-notes/scope-volleyball-floor-dig.webp"
              alt="A volleyball player in a maroon and black kit seated low on the court, arms together to dig the ball"
              sizes="(min-width: 1024px) 615px, 95vw"
              imgClassName="object-[50%_35%]"
              className="h-full min-h-[260px] w-full rounded-none"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
