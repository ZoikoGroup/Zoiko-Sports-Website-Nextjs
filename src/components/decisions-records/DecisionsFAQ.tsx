"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { altBg, line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

const EASE = [0.16, 1, 0.3, 1] as const;

// NOTE: the Figma design shows the first two answers expanded; answers 3–6 are drafted from the page copy — review before launch.
const faqs = [
  {
    q: "Who makes the decision?",
    a: "The authorized human role for that decision, for example the Competition Director for a start-time change. The platform records the decision and does not make it.",
  },
  {
    q: "Can a record be corrected?",
    a: "Yes, through an attributable correction that records who changed it and why. In the model the earlier version is preserved rather than silently overwritten.",
  },
  {
    q: "Who can see or share a record?",
    a: "Each organization sees what its role and agreements allow. For instance, the organizer sees the decision, its basis and history for its event, venue operators see what affects the venue and their requests, and clubs see effective changes and their own acknowledgments.",
  },
  {
    q: "What counts as evidence?",
    a: "A record can reference the supporting request and review note captured with the decision. If evidence is missing, the record says so explicitly rather than implying an attachment exists.",
  },
  {
    q: "Is this secure and compliant?",
    a: "This page does not claim a legal signature system, an immutable ledger, a complete audit record or any regulatory certification. Retention, access and export depend on agreed policy and implemented services.",
  },
  {
    q: "Can it connect to the systems we already use?",
    a: "Data imports, schedule exchanges or external system connections are scoped per event or fixture-block pilot and confirmed in the agreed deployment scope.",
  },
];

export function DecisionsFAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section className={`${altBg} ${sectionPad}`}>
      <div className={`${wrap} grid gap-8 lg:grid-cols-[239px_1fr] lg:items-start lg:gap-10`}>
        <Reveal className="mx-auto w-full max-w-[239px] lg:mx-0 lg:mt-16">
          <Photo
            src="/images/decisions-records/faq-javelin-runway.webp"
            alt="An athlete in a red top releasing a javelin from a blue runway"
            sizes="239px"
            imgClassName="object-center"
            className="aspect-[239/471] w-full"
          />
        </Reveal>

        <Reveal delay={0.1}>
          <SectionTitle>Decisions and records questions.</SectionTitle>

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
