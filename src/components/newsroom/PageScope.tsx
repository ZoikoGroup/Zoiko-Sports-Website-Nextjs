import { Reveal } from "@/components/ui/Reveal";
import { cream, Label, Lead, line, Photo, sectionPad, wrap } from "./shared";

const inScope = [
  "How a visitor can tell exactly who issued an announcement, when, and what it factually claims.",
  "The filter, search and card fields an approved article will expose once published.",
  "The five release modes (withheld, active, expanded, held, withdrawn) that govern every story atomically.",
  "Where this page ends and Press & Media, Release Notes, Insights & Research and Customer Stories begin.",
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
            Every announcement is treated as a scoped, approved claim with a named issuer — never an undifferentiated
            marketing feed or a substitute for a live press service.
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
              src="/images/newsroom/scope-baseball-fielder-black-jersey-crouch.webp"
              alt="A baseball player in a black jersey and cap crouched low with his glove down to field a ground ball"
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
