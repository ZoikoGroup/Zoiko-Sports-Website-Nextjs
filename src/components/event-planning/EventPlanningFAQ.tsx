"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { altBg, line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

const EASE = [0.16, 1, 0.3, 1] as const;

// NOTE: the design shows only the first two answers expanded; the remaining answers are drafted from the page copy. Review before launch.
const faqs = [
  {
    q: "What happens when a fixture moves?",
    a: "In the model, the change is raised as a request and reviewed by those it affects. They revisit dependent checks, assignments and communications, and an authorized party decides. A revised start time may change check due times, but it is not an automatic reschedule.",
  },
  {
    q: "Who approves a change?",
    a: "The party with authority over the matter does, for example the organizer for fixture timing and the venue operator for site safety. Zoiko Sports supports the coordination and does not hold approval authority itself.",
  },
  {
    q: "Can existing tools and schedules be integrated?",
    a: "Required imports and current systems are assessed during scoping. No connector is claimed until it has been confirmed for the agreed pilot.",
  },
  {
    q: "Who owns the data?",
    a: "Data ownership is assessed for each pilot and agreed with the participating organizations in writing. Each organization's information stays scoped to what its role requires.",
  },
  {
    q: "Is this a live product view?",
    a: "No. The schedule, steps and changed-start-time scenario on this page are illustrative narratives with fictional examples, not live product data.",
  },
];

/** The design opens the first two answers; each question then toggles on its own. */
const initiallyOpen = [0, 1];

export function EventPlanningFAQ() {
  const [openSet, setOpenSet] = useState<Set<number>>(() => new Set(initiallyOpen));
  const toggle = (i: number) =>
    setOpenSet((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  const baseId = useId();

  return (
    <section id="event-planning-faq" className={`scroll-mt-24 ${altBg} ${sectionPad}`}>
      <div className={`${wrap} grid gap-8 lg:grid-cols-[244px_1fr] lg:gap-x-7 lg:gap-y-7 xl:px-[106px]`}>
        <Reveal className="lg:col-start-2">
          <SectionTitle>Event planning questions.</SectionTitle>
        </Reveal>

        <Reveal className="mx-auto w-full max-w-[244px] lg:col-start-1 lg:row-start-2 lg:mx-0">
          <Photo
            src="/images/event-planning/faq-basketball-player-dribble-red-kit.webp"
            alt="A basketball player in a red number 30 jersey dribbling the ball up court"
            sizes="244px"
            className="aspect-[244/385] w-full"
          />
        </Reveal>

        <Reveal delay={0.1} className="lg:col-start-2 lg:row-start-2">
          <ul className={`border-t ${line}`}>
            {faqs.map((f, i) => {
              const isOpen = openSet.has(i);
              const panelId = `${baseId}-panel-${i}`;
              return (
                <li key={f.q} className={`border-b ${line}`}>
                  <button
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggle(i)}
                    className="w-full py-[18px] text-left font-heading text-[15px] font-bold text-[#24163A] transition-colors duration-300 hover:text-brand-blue"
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
                        <p className="pb-5 text-[14px] leading-[1.7] text-ink-muted">{f.a}</p>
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
