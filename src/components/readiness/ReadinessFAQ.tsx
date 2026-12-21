"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { altBg, line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

const EASE = [0.16, 1, 0.3, 1] as const;

// NOTE: the design shows only the first answer expanded; the remaining answers are drafted from the page copy. Review before launch.
const faqs = [
  {
    q: "What does readiness mean here?",
    a: "The accountable preparation work needed for a defined event or fixture, including checks, owners, due dates, supporting evidence and unresolved dependencies. It is not an assertion that a venue is safe or legally certified.",
  },
  {
    q: "Who can see or update checks?",
    a: "Access is designed around participating organizations and roles. Who can view, update or review a check is agreed for each scoped deployment, not assumed in advance.",
  },
  {
    q: "Does a completed check mean approved?",
    a: "No. A reviewed check records that a distinct reviewer examined the evidence. Event authorities remain responsible for operational approvals and safety decisions.",
  },
  {
    q: "Does the page show live readiness?",
    a: "No. The fixture, statuses and owners on this page are fictional and static. They illustrate the model and are not live product data.",
  },
  {
    q: "Can readiness work offline?",
    a: "No offline capability is claimed on this page. Connectivity and interruption modes are assessed for each pilot during scoping.",
  },
  {
    q: "How can we evaluate Zoiko Sports?",
    a: "Tell us about one event or a block of fixtures. We will discuss what is in scope and what is not, with no commitments assumed in advance.",
  },
];

export function ReadinessFAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section id="readiness-faq" className={`scroll-mt-24 ${altBg} ${sectionPad}`}>
      <div className={`${wrap} grid gap-8 lg:grid-cols-[244px_1fr] lg:gap-x-7 lg:gap-y-7 xl:px-[106px]`}>
        <Reveal className="lg:col-start-2">
          <SectionTitle>Readiness questions, answered first.</SectionTitle>
        </Reveal>

        <Reveal className="mx-auto w-full max-w-[244px] lg:col-start-1 lg:row-start-2 lg:mx-0">
          <Photo
            src="/images/readiness/faq-rugby-player-ball-carry.webp"
            alt="A rugby player in a grey and black kit carrying the ball in one arm as he sprints upfield"
            sizes="244px"
            className="aspect-[244/408] w-full"
          />
        </Reveal>

        <Reveal delay={0.1} className="lg:col-start-2 lg:row-start-2">
          <ul className={`border-t ${line}`}>
            {faqs.map((f, i) => {
              const isOpen = open === i;
              const panelId = `${baseId}-panel-${i}`;
              return (
                <li key={f.q} className={`border-b ${line}`}>
                  <button
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : i)}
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
