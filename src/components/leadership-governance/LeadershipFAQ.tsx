"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { altBg, line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

const EASE = [0.16, 1, 0.3, 1] as const;

// NOTE: the design shows only the first answer expanded; the remaining answers are drafted from the page copy — review before launch.
const faqs = [
  {
    q: "Who operates Zoiko Sports?",
    a: "Zoiko Tech Inc. operates Zoiko Sports and is a Zoiko Group company. Corporate and Legal reconfirm this wording before each publication.",
  },
  {
    q: "Does Zoiko Sports have a board of directors?",
    a: "This page does not describe a statutory board, audit committee or similar governing body. A board or committee section appears only once its existence, composition and publishing authority are documented and Legal-approved.",
  },
  {
    q: "Who makes event-day and venue safety decisions?",
    a: "Each event’s own authorized personnel. Competition, venue, medical and safety decisions stay with them — corporate governance of Zoiko Tech Inc. does not transfer or substitute for that authority.",
  },
  {
    q: "Can I contact an individual executive through this page?",
    a: "No. No named leadership profiles are published yet, and no personal contact details are listed. Use the general contact route for corporate, media and commercial enquiries.",
  },
  {
    q: "Does approving this design make it public?",
    a: "No. Each section publishes only after its own source evidence passes Corporate and Legal review. Approving the page layout does not approve any name, title, board description or portrait.",
  },
];

export function LeadershipFAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section id="leadership-faq" className={`scroll-mt-24 ${altBg} ${sectionPad}`}>
      <div className={`${wrap} grid gap-8 lg:grid-cols-[315px_1fr] lg:gap-x-5 lg:gap-y-7`}>
        <Reveal className="lg:col-start-2">
          <SectionTitle>Questions people ask</SectionTitle>
        </Reveal>

        <Reveal className="mx-auto w-full max-w-[315px] lg:col-start-1 lg:row-start-2 lg:mx-0">
          <Photo
            src="/images/leadership-governance/faq-volleyball-low-pass-red-kit.webp"
            alt="A volleyball player in a red kit dropping low to pass the ball on an indoor court"
            sizes="315px"
            className="aspect-[315/307] w-full rounded-[10px]"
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
