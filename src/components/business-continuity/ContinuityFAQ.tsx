"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { altBg, line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

const EASE = [0.16, 1, 0.3, 1] as const;

// NOTE: the Figma design shows the first answer expanded; the remaining answers are drafted from the page copy — review before launch.
const faqs = [
  {
    q: "What is the Business Continuity page for?",
    a: "It explains how interruption responsibilities and assurance material could be presented for Zoiko Sports. Exact operational commitments require approved evidence and an applicable written scope.",
  },
  {
    q: "What are the RTO and RPO?",
    a: "No Recovery Time Objective (RTO) or Recovery Point Objective (RPO) is published on this page today. Any recovery figure or target would be published only once Operations, Security and Legal approve named, dated evidence for a defined scope.",
  },
  {
    q: "Can events run without connectivity?",
    a: "Network loss at a venue is listed as an illustrative interruption category to plan around, not a guaranteed offline capability. Any manual-operation procedure is agreed in writing per pilot before an event.",
  },
  {
    q: "Who handles a scheduling or event-day interruption?",
    a: "Zoiko Sports services record interruptions, service status and technical response steps with timestamps. Competition organizers, venue operators and clubs retain operational authority over scheduling, venue readiness, safety and competition decisions.",
  },
  {
    q: "How are other organizations’ records protected?",
    a: "Organizational access boundaries, security controls and record stewardship are governed on separate, evidence-gated Trust Center pages — including Security and Data Governance — and never assumed from a continuity summary.",
  },
  {
    q: "How do we discuss continuity requirements for a pilot?",
    a: "Use Discuss Requirements to describe the interruption scenarios and evidence your organization needs to see. Never send credentials, incident narratives or medical or venue details through a general inquiry.",
  },
];

export function ContinuityFAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section id="continuity-faq" className={`scroll-mt-24 ${altBg} ${sectionPad}`}>
      <div className={`${wrap} grid gap-8 lg:grid-cols-[355px_1fr] lg:gap-x-10 lg:gap-y-7`}>
        <Reveal className="lg:col-start-2">
          <SectionTitle>Continuity due-diligence questions</SectionTitle>
          <p className="mt-3 text-[15.5px] leading-[1.6] text-ink-muted">
            Twelve questions reviewers ask most often, answered within current evidence.
          </p>
        </Reveal>

        <Reveal className="mx-auto w-full max-w-[355px] lg:col-start-1 lg:row-start-2 lg:mx-0">
          <Photo
            src="/images/business-continuity/faq-football-dribble.webp"
            alt="A footballer in a striped sky-blue and white number 10 jersey dribbling a football mid-stride"
            sizes="355px"
            imgClassName="object-[50%_34%]"
            className="aspect-[355/388] w-full rounded-[10px]"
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
