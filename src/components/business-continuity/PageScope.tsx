import { Reveal } from "@/components/ui/Reveal";
import { cream, Label, Lead, line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

const inScope = [
  "The three boundaries this page keeps separate: service continuity, venue/event operations, and technical disaster recovery.",
  "Which decisions stay with participating organizations, and which stay with Zoiko Sports — stated plainly, never implied.",
  "How a pilot-specific continuity scope, support window and exclusions would be agreed in writing before anything is assumed.",
  "The evidence-gated claim register any future resilience statement must pass before it can be published.",
];

export function PageScope() {
  return (
    <section className={`border-b ${line} bg-white ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[760px]">
          <SectionTitle className="text-[clamp(1.75rem,3vw,2rem)]">
            What this page explains, and what it does not.
          </SectionTitle>
          <Lead className="mt-3.5">
            Business continuity is treated as three separate boundaries — service continuity, venue/event operations,
            and technical disaster recovery — never blurred into one another. Every claim here would carry a defined
            scope, owner and review date; anything not yet evidenced stays off the page rather than being implied.
          </Lead>
        </Reveal>

        <div className="mt-9 grid gap-3 lg:grid-cols-2 lg:gap-0">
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
              src="/images/business-continuity/scope-volleyball-dig.webp"
              alt="A volleyball player crouched low on a court digging a yellow-and-blue volleyball"
              sizes="(min-width: 1024px) 640px, 95vw"
              imgClassName="object-[50%_22%]"
              className="h-full min-h-[260px] w-full rounded-none"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
