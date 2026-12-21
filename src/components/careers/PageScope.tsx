import { Reveal } from "@/components/ui/Reveal";
import { cream, Label, Lead, line, Photo, sectionPad, wrap } from "./shared";

const inScope = [
  "How a visitor can tell a reserved route from an actual, verified open role.",
  "The filter, search and card fields an approved listing will expose once published.",
  "The five release modes (withheld, live, open, held, withdrawn) that govern every role atomically.",
  "Where this page ends and Company Overview, Press & Media and Contact begin.",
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
            Every role shown here would be treated as a scoped, approved requisition with a named legal employer —
            never an undifferentiated jobs feed or a substitute for a real application process.
          </Lead>
        </Reveal>

        <div className="mt-9 grid lg:grid-cols-2">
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
              src="/images/careers/scope-discus-thrower-blue-vest-windup.webp"
              alt="A discus thrower in a blue vest winding up inside the throwing cage, arm drawn back with the discus"
              sizes="(min-width: 1024px) 620px, 95vw"
              imgClassName="object-[50%_40%]"
              className="h-full min-h-[260px] w-full rounded-none"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
