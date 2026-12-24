"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

const EASE = [0.16, 1, 0.3, 1] as const;

// NOTE: the Figma design shows the first two answers expanded; answers 3–5 are drafted from the page copy — review before launch.
const faqs = [
  {
    q: "Who handles an event-day issue?",
    a: "The accountable owner named on the exception. In the example, Venue Operations owns both the turnstile issue and the backlog. An exception with no owner is shown as awaiting assignment, not given a false one.",
  },
  {
    q: "Who can approve a change?",
    a: "An authorized role for that decision, such as the Competition Director for a start-time change. Zoiko Sports records the decision and does not make it.",
  },
  {
    q: "Does delivered mean acknowledged?",
    a: "No. Technical notification delivery and human acknowledgment are tracked as separate states. An audience group stays pending until a recipient confirms receipt for themselves.",
  },
  {
    q: "What happens if connectivity fails?",
    a: "Zoiko Sports does not replace statutory, venue-safety or sporting fallback procedures. Participating organizations maintain any manual or offline procedures their event requires.",
  },
  {
    q: "Who owns the data, and what exists today?",
    a: "Access is scoped by organization and event, with no role receiving another organization’s private records. This page describes design direction and an illustrative example — no capability is presented as generally available.",
  },
];

export function EventFAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section className={`border-b ${line} bg-white ${sectionPad}`}>
      <div className={`${wrap} grid gap-8 lg:grid-cols-[239px_1fr] lg:items-start lg:gap-10`}>
        <Reveal className="mx-auto w-full max-w-[239px] lg:mx-0">
          <Photo
            src="/images/event-operations/faq-discus-stadium-throw.webp"
            alt="A discus thrower in a striped singlet spinning inside a stadium under night lights"
            sizes="239px"
            imgClassName="object-center"
            className="aspect-[239/412] w-full"
          />
        </Reveal>

        <Reveal delay={0.1}>
          <SectionTitle>Event-day questions.</SectionTitle>

          <ul className={`mt-7 border-t ${line}`}>
            {faqs.map((f, i) => {
              const isOpen = open === i;
              const panelId = `${baseId}-panel-${i}`;
              return (
                <li key={f.q} className={`border-b ${line}`}>
                  <button
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="w-full py-[18px] text-left font-heading text-[16.5px] font-bold leading-[1.35] text-[#24163A] transition-colors duration-300 hover:text-brand-blue"
                  >
                    {f.q}
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <p className="pb-[18px] text-[15px] leading-[1.65] text-[#4A4458]">{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
