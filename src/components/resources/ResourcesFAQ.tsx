"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { altBg, line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

const EASE = [0.16, 1, 0.3, 1] as const;

// NOTE: the Figma design shows the first answer expanded; the remaining answers are drafted from the page copy — review before launch.
const faqs = [
  {
    q: "What is the Zoiko Sports Resource Center?",
    a: "It is the proposed home for public, reviewed guidance about the operational coordination of sports events. The page launches only once substantive resources are approved.",
  },
  {
    q: "Are product guides available today?",
    a: "Not yet. Product Guides publish only for released, verified product scope, and each guide needs a named owner and review date before it appears. Until then the category stays gated rather than showing placeholder content.",
  },
  {
    q: "Does Zoiko Sports publish customer stories?",
    a: "Only with explicit customer permission, signed usage rights and substantiated, attributable results. No customer story, logo or quoted result is published today.",
  },
  {
    q: "Are pilot learnings public?",
    a: "Pilot learnings may be published only in aggregated, privacy-reviewed form that never identifies a participating organization or cohort. None are published today.",
  },
  {
    q: "Does the Resource Center provide live technical support?",
    a: "No. The Resource Center explains approved public guidance; it is not a support channel. Contact Support is reserved for staffed, tested routing to authenticated or contracted users.",
  },
  {
    q: "How can an organization discuss a pilot?",
    a: "Use the Discuss Requirements route below to describe the guidance or evidence your organization needs. We will tell you plainly what is published, what is in review and what remains open today.",
  },
];

export function ResourcesFAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section id="resources-faq" className={`scroll-mt-24 ${altBg} ${sectionPad}`}>
      <div className={`${wrap} grid gap-8 lg:grid-cols-[357px_1fr] lg:gap-x-10 lg:gap-y-7`}>
        <Reveal className="lg:col-start-2">
          <SectionTitle>Resource Center questions</SectionTitle>
          <p className="mt-3 text-[15.5px] leading-[1.6] text-ink-muted">
            Twelve questions visitors ask most often, answered within current evidence.
          </p>
        </Reveal>

        <Reveal className="mx-auto w-full max-w-[357px] lg:col-start-1 lg:row-start-2 lg:mx-0">
          <Photo
            src="/images/resources/faq-rugby-runner-tackle.webp"
            alt="A rugby player carrying the ball in one arm while breaking away from a tackle"
            sizes="357px"
            imgClassName="object-center"
            className="aspect-[357/406] w-full rounded-[10px]"
          />
        </Reveal>

        <Reveal delay={0.1} className="lg:col-start-2 lg:row-start-2">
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
