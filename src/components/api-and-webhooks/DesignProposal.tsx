import { Reveal } from "@/components/ui/Reveal";
import { cream, Label, Lead, line, Photo, sectionPad, wrap } from "./shared";

const focus = [
  "Treating a technical response and a human decision as two separate, independently recorded facts",
  "Scoping candidate event and record categories, field ownership and recipients before anything is built",
  "Explaining retries, duplicate events and receiver failures honestly instead of implying guaranteed delivery",
  "Defining organization, event, role and purpose boundaries before any read or write is possible",
];

export function DesignProposal() {
  return (
    <section className={`bg-white ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[770px]">
          <h2 className="text-[clamp(1.6rem,2.6vw,2rem)] font-bold leading-[1.2] tracking-tight text-ink">
            A design proposal, not a published capability.
          </h2>
          <Lead className="mt-4">
            No released public API, supported webhook delivery or developer console exists today. This page is not
            proof of an available endpoint. It explains how an interface could be assessed during a bounded pilot —
            not a login console, API playground or technical documentation.
          </Lead>
        </Reveal>

        <div className="mt-8 grid md:grid-cols-2">
          <Reveal className={`${cream} rounded-xl border ${line} px-6 py-6`}>
            <Label>Initial operating focus</Label>
            <ul className="mt-3">
              {focus.map((f) => (
                <li
                  key={f}
                  className={`border-t ${line} py-3.5 text-[14px] font-medium leading-[1.45] text-ink transition-colors duration-300 hover:text-brand-blue`}
                >
                  {f}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1} className="min-h-[280px]">
            <Photo
              src="/images/api-and-webhooks/proposal-table-tennis.webp"
              alt="A table tennis player in a pink shirt watching the ball before a forehand"
              sizes="(min-width: 768px) 620px, 92vw"
              className={`h-full min-h-[280px] w-full border ${line}`}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
