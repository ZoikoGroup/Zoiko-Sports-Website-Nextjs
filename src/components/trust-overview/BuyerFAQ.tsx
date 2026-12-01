"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { divider, Lead, line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

const EASE = [0.16, 1, 0.3, 1] as const;

// NOTE: the design only shows six questions and the first answer; the other answers are drafted from the page copy — review before launch.
const faqs = [
  {
    q: "What is the Zoiko Sports Trust Overview?",
    a: "It is the central place for approved public information about privacy, security, governance, reliability and accessible participation. Only information backed by current owner-approved evidence appears here.",
  },
  {
    q: "Who makes venue safety or competition decisions?",
    a: "Authorized people and organizations — never the platform. Venue, safety, medical and competition decisions stay with the named duty holders; a software signal is only a record and a notification.",
  },
  {
    q: "Is a specific data hosting location guaranteed?",
    a: "No hosting location is promised on this page. Any location commitment would only be stated once it is contractually agreed and evidenced for your organization.",
  },
  {
    q: "Does Zoiko Sports automatically meet named compliance frameworks?",
    a: "No. A framework is named publicly only once it is actually achieved or formally scoped, with an owner and a date. Until then the Compliance route stays reserved.",
  },
  {
    q: "How can I discuss assurance requirements for a pilot?",
    a: "Use Discuss Requirements to describe what your security, privacy or accessibility reviewer needs to see. We will tell you plainly what is published, what is in review and what remains out of scope today.",
  },
  {
    q: "How can I raise an accessibility concern?",
    a: "Use the accessible contact path on the Accessibility route, or Discuss Requirements in the meantime. Concerns are routed to a named owner rather than an automated queue.",
  },
];

export function BuyerFAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section id="buyer-faq" className={`scroll-mt-24 bg-white ${divider} ${sectionPad}`}>
      <div className={`${wrap} grid gap-10 lg:grid-cols-[318px_1fr] lg:gap-8`}>
        <Reveal className="lg:col-start-2">
          <SectionTitle>Buyer diligence questions</SectionTitle>
          <Lead className="mt-3 text-[14.5px]">
            Twelve questions security, privacy and accessibility reviewers ask most often, answered within current
            evidence.
          </Lead>
        </Reveal>

        <Reveal className="mx-auto w-full max-w-[318px] lg:row-start-2 lg:mx-0">
          <Photo
            src="/images/trust-overview/faq-hurdler.webp"
            alt="A hurdler stretched out mid-air over a hurdle on a red running track"
            sizes="318px"
            className="aspect-[324/406] w-full"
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
