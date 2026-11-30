import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { altBg, divider, Lead, sectionPad, SectionTitle, wrap } from "./shared";

const questions = [
  {
    q: "Is a public API available today?",
    a: "No. The source materials do not confirm a released public API or endpoint.",
  },
  {
    q: "Are webhooks live for event updates?",
    a: "No. Webhooks are a gated possibility; event types, receivers and recovery behavior require testing and approval first.",
  },
  {
    q: "Can this page issue API keys?",
    a: "No. There is no public credential issuance here or anywhere until a verified, authenticated capability is approved.",
  },
  {
    q: "What stays explicitly out of scope?",
    a: "Live scores, athlete records, medical data, federation feeds and automatic safety or sporting approval are never implied by this page.",
  },
];

export function AvailabilityScope() {
  return (
    <section className={`${altBg} ${divider} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[760px]">
          <SectionTitle>Availability and scope — only with a signed owner.</SectionTitle>
          <Lead className="mt-3">
            Markets, support and evidence require a written pilot scope. None of the below is a commitment, and some
            are explicit exclusions.
          </Lead>
        </Reveal>

        <RevealGroup className="mt-9 grid gap-x-7 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {questions.map((x) => (
            <RevealItem key={x.q} className="group border-t-2 border-ink pt-5">
              <h3 className="font-heading text-[14.5px] font-semibold text-ink transition-colors duration-300 group-hover:text-brand-blue">
                {x.q}
              </h3>
              <p className="mt-2 text-[13.5px] leading-[1.6] text-ink-muted">{x.a}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
