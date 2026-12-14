"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { altBg, line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

const EASE = [0.16, 1, 0.3, 1] as const;

// NOTE: the design shows only the first answer expanded; the remaining answers are drafted from the page copy — review before launch.
const faqs = [
  {
    q: "Where is Zoiko Sports headquartered?",
    a: "Sacramento, California, United States. Street-address publication remains subject to reconciliation and current Corporate/Legal verification.",
  },
  {
    q: "Does Zoiko Sports have offices in other countries?",
    a: "This page lists only approved corporate office facts. It does not describe country-by-country operations, and no other office or market is implied by the locations shown.",
  },
  {
    q: "Who operates Zoiko Sports?",
    a: "Zoiko Tech Inc. owns and operates Zoiko Sports, and is part of Zoiko Group. That is a group relationship only — not a registered-office or branch claim.",
  },
  {
    q: "Can I visit an office without an appointment?",
    a: "No public visiting arrangement is published. Any visit needs to be arranged in advance through the general contact route.",
  },
  {
    q: "Do office addresses tell me where my data is hosted?",
    a: "No. Office locations say nothing about data residency or hosting. Those terms are confirmed separately and are never inferred from where an office sits.",
  },
  {
    q: "How can an organization discuss a Zoiko Sports pilot?",
    a: "Use Scope a Pilot to describe your event, venues and operating model. Availability in your market is confirmed as part of that conversation, not by this page.",
  },
];

export function GlobalPresenceFAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section id="global-presence-faq" className={`scroll-mt-24 ${altBg} ${sectionPad}`}>
      <div className={`${wrap} grid gap-8 lg:grid-cols-[300px_1fr] lg:gap-x-11 lg:gap-y-7`}>
        <Reveal className="lg:col-start-2">
          <SectionTitle>Questions people ask</SectionTitle>
        </Reveal>

        <Reveal className="mx-auto w-full max-w-[300px] lg:col-start-1 lg:row-start-2 lg:mx-0">
          <Photo
            src="/images/global-presence/faq-basketball-player-navy-kit-dribble.webp"
            alt="A basketball player in a navy and white kit driving down the court while dribbling the ball"
            sizes="300px"
            className="aspect-[300/406] w-full rounded-[10px]"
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
                    className={`w-full text-left font-heading text-[15px] font-bold text-[#24163A] transition-colors duration-300 hover:text-brand-blue ${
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
