"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { altBg, line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

const EASE = [0.16, 1, 0.3, 1] as const;

// NOTE: the Figma design shows the first answer expanded; the remaining answers are drafted from the page copy — review before launch.
const faqs = [
  {
    q: "Are any customer stories published today?",
    a: "No. This page is G0 withheld: no story currently has signed usage rights and independently reviewed evidence, so the public collection stays empty rather than filled with placeholders.",
  },
  {
    q: "Can I trust the metrics in a published story?",
    a: "Each claim is labeled observed, quoted or verified. Only a verified claim is backed by a specific metric source, method, baseline and time window — and where evidence is incomplete, the claim is omitted rather than rounded up or implied.",
  },
  {
    q: "What happens if a customer revokes permission?",
    a: "Withdrawal is atomic. A revoked story loses its card, detail page, search entry, schema and cached preview the same day.",
  },
  {
    q: "How do I report an inaccurate or outdated claim?",
    a: "Use the Report a Correction route below. A disputed claim is suppressed on receipt pending re-evidencing — never attach confidential evidence to a general inquiry.",
  },
  {
    q: "Why don't I see a story from my market or sport?",
    a: "Facets activate only for markets and categories that an actually published story attests. If none is shown, no approved case exists there yet — you can still discuss your situation directly via Scope a Pilot.",
  },
  {
    q: "Where can I read the full rights and evidence model?",
    a: "The claim model on this page sets out the five steps every claim passes — source, rights, independent review, legal and commercial signoff, and a review-due expiry. Privacy and accessibility assurance sit in the Trust Overview.",
  },
];

export function CustomerStoriesFAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section id="customer-stories-faq" className={`scroll-mt-24 ${altBg} ${sectionPad}`}>
      <div className={`${wrap} grid gap-8 lg:grid-cols-[289px_1fr] lg:gap-x-[34px] lg:gap-y-7`}>
        <Reveal className="lg:col-start-2">
          <SectionTitle>Customer Stories questions</SectionTitle>
          <p className="mt-3 text-[15.5px] leading-[1.6] text-ink-muted">
            Twelve questions reviewers ask most often, answered within current evidence.
          </p>
        </Reveal>

        <Reveal className="mx-auto w-full max-w-[289px] lg:col-start-1 lg:row-start-2 lg:mx-0">
          <Photo
            src="/images/customer-stories/faq-tennis-player-leaping-forehand.webp"
            alt="A tennis player in white leaping into a forehand on a grass court"
            sizes="289px"
            imgClassName="object-center"
            className="aspect-[289/388] w-full rounded-[10px]"
          />
        </Reveal>

        <Reveal delay={0.1} className="lg:col-start-2 lg:row-start-2 lg:max-w-[900px]">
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
