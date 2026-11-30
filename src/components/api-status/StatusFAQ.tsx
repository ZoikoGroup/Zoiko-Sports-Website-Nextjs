"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { divider, line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

const EASE = [0.16, 1, 0.3, 1] as const;

// NOTE: the design only shows the first answer; the others are drafted from the page copy — review before launch.
const faqs = [
  {
    q: "Does a healthy status mean my organization has API access?",
    a: "No. Technical availability and customer entitlement are different facts. Access requires an approved authentication and organizational authorization process, independent of any status reading.",
  },
  {
    q: "Does API Status cover every Zoiko Sports feature?",
    a: "No. It would only ever cover named, publicly released interface components. Internal services, customer tenants and unreleased endpoints are never listed.",
  },
  {
    q: "How would incidents be reported?",
    a: "Through dual-control publication: an SRE / on-call owner drafts the incident, a named incident-communications approver publishes it, and Security can veto. Nothing publishes automatically.",
  },
  {
    q: "What is the difference between degraded and unavailable?",
    a: "Degraded is a proposed state where an approved check reports reduced, not absent, behavior. Unavailable is a separately approved, severe failure condition. Neither implies a venue, competition or safety consequence.",
  },
  {
    q: "Are incidents updated in real time?",
    a: "No real-time promise is made. Freshness would be disclosed on the page, and no auto-polling claim or guaranteed update cadence appears without staffed coverage.",
  },
  {
    q: "What happens if status information is stale?",
    a: "The component renders as Unknown — never healthy. Missing, stale or unauthenticated evidence always falls back to Unknown rather than a green badge.",
  },
  {
    q: "Where can I discuss integration requirements?",
    a: "Use Discuss Integrations to tell us which released interfaces, organizations and continuity expectations matter for your evaluation. It routes to one shared review.",
  },
  {
    q: "Where can I find broader system status or technical documentation?",
    a: "System status is a separate Trust/Support utility, and Developer Documentation is its own gated destination. Neither is merged with API Status.",
  },
];

export function StatusFAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section className={`bg-white ${divider} ${sectionPad}`}>
      <div className={`${wrap} grid gap-10 lg:grid-cols-[318px_1fr] lg:gap-6`}>
        <Reveal className="lg:col-start-2">
          <SectionTitle>Questions about API Status</SectionTitle>
        </Reveal>

        <Reveal className="mx-auto w-full max-w-[318px] lg:row-start-2 lg:mx-0">
          <Photo
            src="/images/api-status/faq-motogp-celebration.webp"
            alt="A motorcycle racer standing on the footpegs of his bike with both fists raised"
            sizes="318px"
            className="aspect-[317/521] w-full"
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
                    className={`w-full text-left font-heading text-[15.5px] font-semibold text-ink transition-colors duration-300 hover:text-brand-blue ${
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
