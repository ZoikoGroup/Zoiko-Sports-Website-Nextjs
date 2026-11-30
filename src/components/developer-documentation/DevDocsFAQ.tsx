"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { altBg, divider, line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

const EASE = [0.16, 1, 0.3, 1] as const;

// NOTE: the design only shows the first answer; the others are drafted from the page copy — review before launch.
const faqs = [
  {
    q: "Is Zoiko Sports developer documentation publicly available?",
    a: "The navigation identifies Developer Documentation as a future destination. Public reference material appears only once a specific interface has been implemented, tested, documented and approved for release. Until then, the Integrations Overview is the appropriate starting point.",
  },
  {
    q: "Which sports and competitions can be integrated?",
    a: "No general supported-sports or connector catalogue is confirmed. Coverage is validated per sport, workflow and interface during a scoped pilot.",
  },
  {
    q: "Can I import files or connect an existing system?",
    a: "Only as part of a written pilot scope. Existing systems are discussed in a staffed scoping conversation — live exports and configuration files are never collected through this page.",
  },
  {
    q: "Will documentation include code examples?",
    a: "Once an interface is released, examples would be generated from the approved, versioned contract and use synthetic data only, scanned for real identifiers before publication.",
  },
  {
    q: "How will changes to interfaces be communicated?",
    a: "Through a versioned changelog with approval provenance. The changelog stays hidden until a first interface is released.",
  },
  {
    q: "Is API Status a live status page?",
    a: "No. API Status is a separate, independently gated destination. It stays hidden until a monitored service exists and is never used as an availability badge for this documentation.",
  },
  {
    q: "Where can I discuss a planned integration?",
    a: "Use Discuss Integrations to tell us which interfaces, events or systems your evaluation depends on. It routes to one shared, staffed review — never an automatic credential or access grant.",
  },
  {
    q: "Can Zoiko Sports automatically approve competition or venue decisions?",
    a: "No. A delivered webhook or API response proves transport only. Competition, venue and safety decisions remain with the authorized human duty holders.",
  },
];

export function DevDocsFAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section className={`${altBg} ${divider} ${sectionPad}`}>
      <div className={`${wrap} grid gap-10 lg:grid-cols-[318px_1fr] lg:gap-6`}>
        <Reveal className="lg:col-start-2">
          <SectionTitle>Questions about Developer Documentation</SectionTitle>
        </Reveal>

        <Reveal className="mx-auto w-full max-w-[318px] lg:row-start-2 lg:mx-0">
          <Photo
            src="/images/developer-documentation/faq-volleyball-player.webp"
            alt="A volleyball player in a red kit crouching courtside with a hand resting on the ball"
            sizes="318px"
            className="aspect-[318/544] w-full"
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
