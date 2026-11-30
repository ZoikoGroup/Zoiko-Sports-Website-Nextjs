import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { altBg, divider, Lead, sectionPad, SectionTitle, wrap } from "./shared";

const questions = [
  {
    q: "Is a public API status page live today?",
    a: "No. The present evidence state is G0 — withheld. No monitoring feed, component list or uptime figure is published anywhere.",
  },
  {
    q: "Does this page show real incidents?",
    a: "No. Every example here is a fictional, labeled specimen. No live monitoring exists behind it.",
  },
  {
    q: "Can I subscribe to status updates?",
    a: "No. A subscription control requires verified consent, delivery and unsubscribe handling before it can appear.",
  },
  {
    q: "What stays explicitly separate?",
    a: "API Status is never merged with the Trust/Support System Status utility, and a technical delivery is never shown as a human acknowledgment.",
  },
];

export function AvailabilityRelease() {
  return (
    <section className={`${altBg} ${divider} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[770px]">
          <SectionTitle>Availability — only with a signed release.</SectionTitle>
          <Lead className="mt-3">
            A live status destination requires a written release decision. None of the below is a commitment, and some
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
