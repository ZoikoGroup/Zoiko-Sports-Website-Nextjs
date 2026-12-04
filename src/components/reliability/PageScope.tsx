import { Reveal } from "@/components/ui/Reveal";
import { cream, Label, Lead, line, Photo, sectionPad, wrap } from "./shared";

const inScope = [
  "The operating arrangements and dependencies relevant to coordinated competition and venue workflows.",
  "How a request moves from human decision through notification to a recorded acknowledgment.",
  "The claim-level evidence, ownership and review cycle every public reliability statement must pass.",
  "Where this page ends and System Status, Business Continuity and Security begin.",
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
            Reliability is treated as an evidence-gated claim register, not a marketing badge wall. Every statement here
            would carry a defined scope, owner and review date — and anything not yet evidenced stays off the page
            rather than being implied.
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
              src="/images/reliability/scope-f1-helmet-gloves.webp"
              alt="A Formula 1 driver in green racing overalls and neon-striped helmet pulling on gloves"
              sizes="(min-width: 1024px) 640px, 95vw"
              imgClassName="object-[50%_38%]"
              className="h-full min-h-[260px] w-full rounded-none"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
