import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { divider, Lead, line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

const questions = [
  {
    label: "WHAT CHANGED",
    title: "Start time moved from 12:15 to 12:25.",
    text: "The record shows the previous time, the new time and the reason.",
  },
  {
    label: "WHO IS ACCOUNTABLE",
    title: "Venue Operations owns the turnstile issue and the backlog.",
    text: "Each exception has one accountable owner.",
  },
  {
    label: "WHO MAY APPROVE",
    title: "The Competition Director.",
    text: "Approval is by an authorized role, with the actor and basis recorded.",
  },
];

export function DelayDecision() {
  return (
    <section className={`border-b ${line} bg-white ${divider} ${sectionPad}`}>
      <div className={`${wrap} grid gap-7 lg:grid-cols-[1fr_295px] lg:items-stretch`}>
        <div className="flex flex-col justify-between gap-7">
          <Reveal className="max-w-[780px]">
            <SectionTitle>The delay decision, in four questions.</SectionTitle>
            <Lead className="mt-3.5">
              At 12:15 the start time moved from 12:15 to 12:25. Here is what the record shows.
            </Lead>
          </Reveal>

          <RevealGroup className="grid gap-5 sm:grid-cols-3">
            {questions.map((q) => (
              <RevealItem
                key={q.label}
                className={`flex h-full flex-col rounded-2xl border ${line} bg-[#F6F5F0] p-[26.8px]`}
              >
                <h3 className="text-[12px] font-extrabold uppercase tracking-[0.083em] text-[#4A3A66]">{q.label}</h3>
                <p className="mt-2.5 font-heading text-[16px] font-bold leading-[1.4] text-[#24163A]">{q.title}</p>
                <p className="mt-2.5 text-[14px] leading-[1.55] text-ink-muted">{q.text}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>

        <Reveal delay={0.15} className="mx-auto w-full max-w-[295px] lg:mx-0">
          <Photo
            src="/images/event-operations/delay-muay-thai-knee-strike.webp"
            alt="A Muay Thai fighter throwing a high knee and punch against a teal studio background"
            sizes="295px"
            imgClassName="object-top"
            className={`aspect-[295/317] w-full border ${line} lg:aspect-auto lg:h-full`}
          />
        </Reveal>
      </div>
    </section>
  );
}
