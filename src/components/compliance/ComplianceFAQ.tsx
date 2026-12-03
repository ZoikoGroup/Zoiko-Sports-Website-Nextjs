"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { altBg, divider, Lead, line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

const EASE = [0.16, 1, 0.3, 1] as const;

// NOTE: the design only shows the first answer; the others are drafted from the page copy — review before launch.
const faqs = [
  {
    q: "What is the purpose of the Compliance page?",
    a: "It is intended to explain compliance or assurance information that has been independently checked and approved for publication. It is not an unconditional statement that Zoiko Sports, every feature or every customer use complies with all laws or standards.",
  },
  {
    q: "Would an attestation cover every Zoiko Sports service?",
    a: "No. Scope is per-claim, not global: coverage would be limited to the entities, systems, versions, markets and dates named in the supporting evidence, and never inherited by adjacent services.",
  },
  {
    q: "Where could an organization review more detailed evidence?",
    a: "Through a scoped diligence request routed to a named reviewer. There is no public document library, and a request does not promise report access, a specific certification or a response time.",
  },
  {
    q: "How would expired or changed evidence be handled?",
    a: "A statement without a current owner and review date would be withdrawn, not left showing a stale date. Expired evidence, a disputed issuer or a missing approval removes the statement, with a controlled audit record retained.",
  },
  {
    q: "Does compliance information mean a venue or event is safe?",
    a: "No. A compliance statement is not a safety or legal clearance. Venue, safety, medical and competition decisions stay with authorized people and organizations.",
  },
  {
    q: "How can we discuss our organization’s assurance requirements?",
    a: "Use Discuss Assurance Requirements. A minimal inquiry captures organization, question category and contact, and a human reviewer triages it. Never send passwords, audit reports or confidential evidence through a public form.",
  },
];

export function ComplianceFAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section id="compliance-faq" className={`scroll-mt-24 ${altBg} ${divider} ${sectionPad}`}>
      <div className={`${wrap} grid gap-10 lg:grid-cols-[294px_1fr] lg:gap-8`}>
        <Reveal className="lg:col-start-2">
          <SectionTitle>Compliance questions</SectionTitle>
          <Lead className="mt-3 text-[14.5px]">
            Twelve questions buyers and reviewers ask most often, answered within current evidence.
          </Lead>
        </Reveal>

        <Reveal className="mx-auto w-full max-w-[294px] lg:row-start-2 lg:mx-0">
          <Photo
            src="/images/compliance/faq-baseball-windup.webp"
            alt="A baseball pitcher in a grey uniform with his front leg raised high mid-windup"
            sizes="294px"
            className="aspect-[294/389] w-full"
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
