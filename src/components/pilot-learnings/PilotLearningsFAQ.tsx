"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { altBg, line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

const EASE = [0.16, 1, 0.3, 1] as const;

// NOTE: the Figma design shows the first answer expanded; the remaining answers are drafted from the page copy — review before launch.
const faqs = [
  {
    q: "Are any pilot learnings published today?",
    a: "No. This page is G0 withheld: no observation currently has a signed source, rights check and independent C10 evidence review, so the public index stays empty rather than filled with placeholders.",
  },
  {
    q: "Does a pilot learning prove this will work for my organization?",
    a: "No. A learning describes a contextual observation from a specific cohort and timeframe — not a guaranteed result. Its limitations and comparability notes sit before any practical takeaway so you can judge how far it applies.",
  },
  {
    q: "What evidence backs a published learning?",
    a: "Each learning links to a source artifact, cohort and observation window, passes rights, privacy and independent method review, and shows numerator, denominator, period and method for any numeric claim.",
  },
  {
    q: "Why don't I see a learning from my sport or market?",
    a: "Facets activate only for audiences, topics and markets that an actually published learning attests. If none is shown, no approved observation exists there yet — you can still discuss your situation directly via Scope a Pilot.",
  },
  {
    q: "How does this differ from Customer Stories?",
    a: "Customer Stories are named, rights-approved proof from a specific customer. Pilot Learnings are anonymous, aggregated observations — a separate product that never identifies a participating organization.",
  },
  {
    q: "Where can I read the full methodology?",
    a: "The sections on this page set it out: how a learning reads in detail, and the five steps every observation passes before it can earn its place — source, rights and privacy, independent review, C10 evidence and a named owner.",
  },
];

export function PilotLearningsFAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section id="pilot-learnings-faq" className={`scroll-mt-24 ${altBg} ${sectionPad}`}>
      <div className={`${wrap} grid gap-8 lg:grid-cols-[289px_1fr] lg:gap-x-[42px] lg:gap-y-7`}>
        <Reveal className="lg:col-start-2">
          <SectionTitle>Pilot Learnings questions</SectionTitle>
          <p className="mt-3 text-[15.5px] leading-[1.6] text-ink-muted">
            Twelve questions reviewers ask most often, answered within current evidence.
          </p>
        </Reveal>

        <Reveal className="mx-auto w-full max-w-[289px] lg:col-start-1 lg:row-start-2 lg:mx-0">
          <Photo
            src="/images/pilot-learnings/faq-tennis-player-sliding-clay.webp"
            alt="A tennis player in a white cap sliding into a forehand on a clay court"
            sizes="289px"
            imgClassName="object-center"
            className="aspect-[289/383] w-full rounded-[10px]"
          />
        </Reveal>

        <Reveal delay={0.1} className="lg:col-start-2 lg:row-start-2 lg:max-w-[900px]">
          <ul>
            {faqs.map((f, i) => {
              const isOpen = open === i;
              const panelId = `${baseId}-panel-${i}`;
              return (
                <li key={f.q} className={`border-b ${line}`}>
                  <button
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className={`w-full text-left font-heading text-[16px] font-bold text-[#24163A] transition-colors duration-300 hover:text-brand-blue ${
                      i === 0 ? "pb-4" : "py-4"
                    }`}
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
                        <p className="pb-5 text-[14.5px] leading-[1.6] text-ink-muted">{f.a}</p>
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
