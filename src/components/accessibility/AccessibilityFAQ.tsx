"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { divider, Lead, line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

const EASE = [0.16, 1, 0.3, 1] as const;

// NOTE: the design only shows the first answer; the others are drafted from the page copy — review before launch.
const faqs = [
  {
    q: "What is this page for?",
    a: "It is intended to explain the accessibility scope of Zoiko Sports public information and provide an approved path to report barriers. Publication of a formal statement requires evidence and owner approval.",
  },
  {
    q: "Can I use this website with a keyboard?",
    a: "Keyboard navigation is a design requirement: every interactive element, including menus and dialogs, is designed to be reachable and operable without a mouse. It is treated as validated only once confirmed against a specific release build.",
  },
  {
    q: "What should I include when reporting a problem?",
    a: "The page or feature, the steps to reproduce and what happened. Browser or assistive-technology details help but are optional. You never need to give a diagnosis, disability label or medical documentation.",
  },
  {
    q: "Will someone reply within a set time?",
    a: "Not yet. Until a staffed process is approved, we will not promise a response time we cannot keep, and a reporting route will appear on this page only once it is confirmed staffed and tested.",
  },
  {
    q: "Are PDFs and videos accessible?",
    a: "Documents and downloads have not yet been evaluated, and no document or media accessibility state is published. When one is approved, it will name the affected format, a tested alternative and its review owner.",
  },
  {
    q: "Does the platform approve venue safety decisions?",
    a: "No. Venue, safety, medical and competition decisions stay with authorized people and organizations. Accessibility feedback is not an emergency reporting service.",
  },
];

export function AccessibilityFAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section id="accessibility-faq" className={`scroll-mt-24 bg-white ${divider} ${sectionPad}`}>
      <div className={`${wrap} grid gap-10 lg:grid-cols-[294px_1fr] lg:gap-8`}>
        <Reveal className="lg:col-start-2">
          <SectionTitle>Accessibility questions</SectionTitle>
          <Lead className="mt-3 text-[14.5px]">
            Twelve questions visitors ask most often, answered within current evidence.
          </Lead>
        </Reveal>

        <Reveal className="mx-auto w-full max-w-[294px] lg:row-start-2 lg:mx-0">
          <Photo
            src="/images/accessibility/faq-basketball-drive.webp"
            alt="A basketball player in a gold number 8 jersey driving low to the basket with the ball"
            sizes="294px"
            className="aspect-[294/388] w-full"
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
