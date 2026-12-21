"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { altBg, line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

const EASE = [0.16, 1, 0.3, 1] as const;

// NOTE: the design shows only the first answer expanded; the remaining answers are drafted from the page copy — review before launch.
const faqs = [
  {
    q: "Are any release notes published today?",
    a: "No. This page is RN0 withheld: no change currently has signed release evidence, a verified rollout scope and Content/Security signoff, so the public archive stays empty rather than filled with placeholders.",
  },
  {
    q: "How is this different from System Status or API Status?",
    a: "Release notes are a historical record of shipped, verified changes. System Status covers live operational health and incidents, and API Status covers availability of public developer interfaces — neither is ever replaced by a changelog entry.",
  },
  {
    q: "Does this page show an upcoming or planned feature?",
    a: "No. This is release history, not a roadmap. A planned or staged capability never appears here ahead of its actual release.",
  },
  {
    q: "Are security fixes described here?",
    a: "Only safe, verified constraints may appear as known limitations. Sensitive incident or vulnerability detail never appears in a release note; binding security commitments live in the Trust Overview.",
  },
  {
    q: "How do corrections work?",
    a: "A disputed note is suppressed on receipt pending re-verification. Any correction or supersession is then shown as a dated notice in the note's correction history — never silently overwritten.",
  },
  {
    q: "How do I report an inaccurate release note?",
    a: "Use the Report a Correction route below for a factual mismatch. Never attach confidential account or security details to a general inquiry.",
  },
];

export function ReleaseNotesFAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section id="release-notes-faq" className={`scroll-mt-24 ${altBg} ${sectionPad}`}>
      <div className={`${wrap} grid gap-8 lg:grid-cols-[289px_1fr] lg:gap-x-14 lg:gap-y-7`}>
        <Reveal className="lg:col-start-2">
          <SectionTitle>Release Notes questions</SectionTitle>
          <p className="mt-3 text-[15.5px] leading-[1.6] text-ink-muted">
            Twelve questions readers ask most often, answered within current evidence.
          </p>
        </Reveal>

        <Reveal className="mx-auto w-full max-w-[289px] lg:col-start-1 lg:row-start-2 lg:mx-0">
          <Photo
            src="/images/release-notes/faq-tennis-clay-backhand-run.webp"
            alt="A tennis player in a white cap and white shorts running across a clay court mid-backhand"
            sizes="289px"
            imgClassName="object-center"
            className="aspect-[289/383] w-full rounded-[10px]"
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
