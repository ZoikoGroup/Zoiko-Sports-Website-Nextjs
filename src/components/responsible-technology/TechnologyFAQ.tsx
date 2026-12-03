"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { altBg, divider, Lead, line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

const EASE = [0.16, 1, 0.3, 1] as const;

// NOTE: the design only shows the first answer; the others are drafted from the page copy — review before launch.
const faqs = [
  {
    q: "What does Responsible Technology mean at Zoiko Sports?",
    a: "It is a proposed governance topic for any AI or automated-decision functionality that may be publicly released in the future. The supplied Zoiko Sports source materials do not establish a released AI capability, so this page must remain gated until exact uses, limits and oversight are verified.",
  },
  {
    q: "How is an automated recommendation different from a decision?",
    a: "A recommendation is information for an authorized person to weigh — it carries no authority on its own. A decision is made by the named person responsible for that scope, and only their decision changes an event, safety or access outcome.",
  },
  {
    q: "Do AI tools use participant, athlete or child data?",
    a: "No AI or automated-decision capability is released today, and this page has no prompt box, upload path or athlete or medical data collection. Any future data use would have to be set out in the Privacy Policy or signed terms before release.",
  },
  {
    q: "Does Zoiko Sports train models on customer records?",
    a: "No model-training use of customer records is claimed or published. Any future use would require legal review, an approved scope and a binding notice in the applicable Privacy Policy or agreement — never a statement on this page alone.",
  },
  {
    q: "How would errors or unreliable outputs be handled?",
    a: "A future generated output would carry source, version and non-authoritative labeling, and an authorized person could reject, override or correct it. No report-an-error channel is staffed yet; one would open only once implemented and approved.",
  },
  {
    q: "Are the models independently audited or certified?",
    a: "No. This guide claims no AI-specific certification, audit outcome or compliance badge, and no accuracy or fairness figure is published without methodology, context and a named reviewer.",
  },
];

export function TechnologyFAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section id="responsible-technology-faq" className={`scroll-mt-24 ${altBg} ${divider} ${sectionPad}`}>
      <div className={`${wrap} grid gap-10 lg:grid-cols-[294px_1fr] lg:gap-8`}>
        <Reveal className="lg:col-start-2">
          <SectionTitle>Responsible Technology guide questions</SectionTitle>
          <Lead className="mt-3 text-[14.5px]">
            Twelve questions enterprise and privacy reviewers ask most often, answered within current evidence.
          </Lead>
        </Reveal>

        <Reveal className="mx-auto w-full max-w-[294px] lg:row-start-2 lg:mx-0">
          <Photo
            src="/images/responsible-technology/faq-tennis-lunge.webp"
            alt="A tennis player in a checked shirt lunging low to reach a ball with his racket on a hard court"
            sizes="294px"
            className="aspect-[294/412] w-full"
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
