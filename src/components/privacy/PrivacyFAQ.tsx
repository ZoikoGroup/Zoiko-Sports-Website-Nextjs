"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { altBg, divider, Lead, line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

const EASE = [0.16, 1, 0.3, 1] as const;

// NOTE: the design only shows the first answer; the others are drafted from the page copy — review before launch.
const faqs = [
  {
    q: "Where can I find the formal Zoiko Sports Privacy Policy?",
    a: "This page is a plain-language explainer. The binding Privacy Policy is a separate, Legal-approved destination with its own entity, effective date and jurisdiction. If that policy is unavailable, this guide is not a substitute for it.",
  },
  {
    q: "Does Zoiko Sports act as a data controller or processor?",
    a: "That role depends on the applicable contract and is set out in the Privacy Policy or signed terms. This guide does not state a controller or processor position on its own.",
  },
  {
    q: "Can I request access, correction or deletion of my information?",
    a: "Rights requests follow the process named in the applicable Privacy Policy. They are never handled through a form on this page or through a pilot inquiry.",
  },
  {
    q: "Is information kept in a specific country or region?",
    a: "No hosting region or transfer-safeguard claim is published today. A location is stated only once it is evidenced and approved — ask a scoped question if it matters for your review.",
  },
  {
    q: "Can I include athlete, medical or identity information with a pilot inquiry?",
    a: "No. The pilot inquiry collects only its 14 qualification fields. Never send athlete, medical, safeguarding, identity or access-credential information through it or any public form.",
  },
  {
    q: "How can I raise a privacy question about a proposed pilot?",
    a: "Use Discuss Privacy Requirements. A named function reviews each question and tells you plainly what is published, what is under review and what stays with the Privacy Policy.",
  },
];

export function PrivacyFAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section id="privacy-faq" className={`scroll-mt-24 ${altBg} ${divider} ${sectionPad}`}>
      <div className={`${wrap} grid gap-10 lg:grid-cols-[294px_1fr] lg:gap-6`}>
        <Reveal className="lg:col-start-2">
          <SectionTitle>Privacy guide questions</SectionTitle>
          <Lead className="mt-3 text-[14.5px]">
            Twelve questions privacy and procurement reviewers ask most often, answered within current evidence.
          </Lead>
        </Reveal>

        <Reveal className="mx-auto w-full max-w-[294px] lg:row-start-2 lg:mx-0">
          <Photo
            src="/images/privacy/faq-field-hockey-shot.webp"
            alt="A field hockey player swinging her stick through a hard shot on an artificial pitch"
            sizes="294px"
            className="aspect-[294/406] w-full"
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
