"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { altBg, line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

const EASE = [0.16, 1, 0.3, 1] as const;

// NOTE: the Figma design shows the first answer expanded; the remaining answers are drafted from the page copy — review before launch.
const faqs = [
  {
    q: "What does the System Status page show?",
    a: "If independently launched and maintained, /status would summarize the current verified state of explicitly listed Zoiko Sports service components and approved incident or maintenance notices. No live page exists today.",
  },
  {
    q: 'What does "Status unknown" mean?',
    a: "Unknown is the default state whenever observation evidence is missing, stale or unauthenticated. It never implies a healthy component — missing data renders as Unknown rather than a green badge.",
  },
  {
    q: "How often would status information update?",
    a: "No live refresh timer, auto-polling claim or guaranteed update cadence is promised without staffed coverage. Any future release would disclose freshness policy and last-observed timestamps alongside each reading.",
  },
  {
    q: "Does System Status cover public APIs and webhooks?",
    a: "No. Integrations → API Status is a separate future/gated developer-interface destination and is never merged with System Status telemetry or redirected into one combined badge.",
  },
  {
    q: "How can we discuss monitoring requirements for a pilot?",
    a: "Use Discuss Requirements to share which services, organizations and freshness expectations matter for your evaluation. Never send credentials, incident narratives or monitoring secrets through a public form.",
  },
];

export function SystemStatusFAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section id="status-faq" className={`scroll-mt-24 ${altBg} ${sectionPad}`}>
      <div className={`${wrap} grid gap-8 lg:grid-cols-[355px_1fr] lg:gap-x-10 lg:gap-y-7`}>
        <Reveal className="lg:col-start-2">
          <SectionTitle>Questions about System Status</SectionTitle>
          <p className="mt-3 text-[15.5px] leading-[1.6] text-ink-muted">
            Twelve questions reviewers ask most often, answered within current evidence.
          </p>
        </Reveal>

        <Reveal className="mx-auto w-full max-w-[355px] lg:col-start-1 lg:row-start-2 lg:mx-0">
          <Photo
            src="/images/system-status/faq-baseball-pitch-release.webp"
            alt="A baseball pitcher in a grey jersey and navy cap mid-follow-through after releasing the ball"
            sizes="355px"
            imgClassName="object-[50%_21%]"
            className="aspect-[355/322] w-full rounded-[10px]"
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
