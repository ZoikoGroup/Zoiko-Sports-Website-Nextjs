"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { altBg, line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

const EASE = [0.16, 1, 0.3, 1] as const;

// NOTE: the design shows only the first answer expanded; the remaining answers are drafted from the page copy — review before launch.
const faqs = [
  {
    q: "What is Zoiko Sports?",
    a: "Zoiko Sports is a sports technology platform being built for the organizations that deliver sport, with an initial focus on coordination between competition and venue operations. Broader data and intelligence capabilities are a future direction, not a current feature.",
  },
  {
    q: "What does Zoiko Sports initially focus on?",
    a: "Competition and venue coordination around one event or fixture block — planning, preparing, coordinating and reviewing the information, responsibilities and decisions that connect them.",
  },
  {
    q: "Is Zoiko Sports available for every sport or country?",
    a: "Zoiko Sports is designed for multi-sport, multi-organization and multi-jurisdiction use, subject to market readiness. Availability and supported functions depend on the agreed pilot scope.",
  },
  {
    q: "Does Zoiko Sports replace event-day safety or competition authorities?",
    a: "No. Authorized people and organizations retain authority for operational, safety, competition and other real-world decisions. A software record is not independent authorization to operate an event or venue.",
  },
  {
    q: "How can I contact Zoiko Sports?",
    a: "Use the Contact page for general, corporate, media and commercial enquiries, or Scope a Pilot if you are evaluating Zoiko Sports for an event or fixture block.",
  },
];

export function CompanyFAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section id="company-faq" className={`scroll-mt-24 ${altBg} ${sectionPad}`}>
      <div className={`${wrap} grid gap-8 lg:grid-cols-[314px_1fr] lg:gap-x-14 lg:gap-y-7`}>
        <Reveal className="lg:col-start-2">
          <SectionTitle>Questions people ask about the company</SectionTitle>
        </Reveal>

        <Reveal className="mx-auto w-full max-w-[314px] lg:col-start-1 lg:row-start-2 lg:mx-0">
          <Photo
            src="/images/company/faq-athlete-high-kick-studio.webp"
            alt="A martial artist in black shorts holding a high knee kick against a pale studio backdrop"
            sizes="314px"
            className="aspect-[314/330] w-full rounded-[10px]"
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
