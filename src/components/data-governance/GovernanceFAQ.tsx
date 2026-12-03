"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { divider, Lead, line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

const EASE = [0.16, 1, 0.3, 1] as const;

// NOTE: the design only shows the first answer; the others are drafted from the page copy — review before launch.
const faqs = [
  {
    q: "What does data governance mean for Zoiko Sports?",
    a: "In this guide, data governance means making organizational roles, access boundaries, record responsibilities and lifecycle questions understandable to organizations that collaborate around events. It describes an intended design — not confirmation that a governance feature or legal agreement is live today.",
  },
  {
    q: "Can a venue operator change a competition decision?",
    a: "No. Access is intended to follow organization, event and role, and competition decisions stay with the authorized person who makes them. A venue operator would act only within venue and safety scope, and only where that is contract-verified.",
  },
  {
    q: "How long does Zoiko Sports retain event records?",
    a: "No retention period is published today. Any period must trace to an approved contract or notice — see the applicable Privacy Policy or your signed terms.",
  },
  {
    q: "Can an organization request deletion of a shared record?",
    a: "No deletion workflow is released. A request would be subject to legal hold, the written agreement and human review — never an automatic or self-service action.",
  },
  {
    q: "Does Zoiko Sports provide data governance certifications?",
    a: "No. This guide claims no certification, audit outcome or compliance badge.",
  },
];

export function GovernanceFAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section id="data-governance-faq" className={`scroll-mt-24 bg-white ${divider} ${sectionPad}`}>
      <div className={`${wrap} grid gap-10 lg:grid-cols-[294px_1fr] lg:gap-8`}>
        <Reveal className="lg:col-start-2">
          <SectionTitle>Data governance guide questions</SectionTitle>
          <Lead className="mt-3 text-[14.5px]">
            Twelve questions privacy and procurement reviewers ask most often, answered within current evidence.
          </Lead>
        </Reveal>

        <Reveal className="mx-auto w-full max-w-[294px] lg:row-start-2 lg:mx-0">
          <Photo
            src="/images/data-governance/faq-volleyball-runner.webp"
            alt="A volleyball player in a red number 21 kit running across the court during a match"
            sizes="294px"
            className="aspect-[294/354] w-full"
          />
        </Reveal>

        <Reveal delay={0.1} className="lg:row-start-2">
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
                    className={`w-full text-left font-heading text-[15px] font-semibold text-ink transition-colors duration-300 hover:text-brand-blue ${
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
                        <p className="pb-5 text-[14px] leading-[1.65] text-ink-muted">{f.a}</p>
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
