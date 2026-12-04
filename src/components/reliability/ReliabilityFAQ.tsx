"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { altBg, line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

const EASE = [0.16, 1, 0.3, 1] as const;

// NOTE: the Figma design shows the first answer expanded; the remaining answers are drafted from the page copy — review before launch.
const faqs = [
  {
    q: "What does reliability mean for Zoiko Sports?",
    a: "It concerns the operating arrangements and dependencies relevant to coordinated competition and venue workflows. Any statement about a currently available feature, measured performance or support level needs separate evidence and approval.",
  },
  {
    q: "Is offline operation supported?",
    a: "No offline or automatic-sync guarantee is published until independently tested and evidenced. Coordination features assume a working connection at the point of use, and organizations maintain any manual fallback procedure their event requires.",
  },
  {
    q: "Does the platform decide whether a venue is safe to open?",
    a: "No. Operating status, delivered notifications and coordination records never authorize venue access, crowd safety, medical readiness or competition starts — authorized people retain that authority under their own procedures.",
  },
  {
    q: "What are the current recovery or restoration targets?",
    a: "No uptime percentage, response-time figure, recovery objective or support-hours claim is published today. Any future public metric must name its denominator, observation window, exclusions, reviewer and expiry.",
  },
  {
    q: "What organizations and markets does the operating approach cover?",
    a: "It addresses competition organizers, venue operators and clubs participating in scoped coordination workflows. Any commercial scope, market coverage or service commitment requires an applicable signed agreement.",
  },
  {
    q: "How does Reliability differ from Business Continuity?",
    a: "Reliability covers verified operating arrangements, dependencies and request-to-acknowledgment tracking, whereas Business Continuity covers interruption responsibility boundaries and resilience material on its own separate page.",
  },
];

export function ReliabilityFAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section id="reliability-faq" className={`scroll-mt-24 ${altBg} ${sectionPad}`}>
      <div className={`${wrap} grid gap-8 lg:grid-cols-[357px_1fr] lg:gap-x-10 lg:gap-y-7`}>
        <Reveal className="lg:col-start-2">
          <SectionTitle>Reliability due-diligence questions</SectionTitle>
          <p className="mt-3 text-[15.5px] leading-[1.6] text-ink-muted">
            Twelve questions reviewers ask most often, answered within current evidence.
          </p>
        </Reveal>

        <Reveal className="mx-auto w-full max-w-[357px] lg:col-start-1 lg:row-start-2 lg:mx-0">
          <Photo
            src="/images/reliability/faq-cricket-batter-stance.webp"
            alt="A cricket batter in a sky-blue kit and helmet poised at the crease"
            sizes="357px"
            imgClassName="object-center"
            className="aspect-[357/388] w-full rounded-[10px]"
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
