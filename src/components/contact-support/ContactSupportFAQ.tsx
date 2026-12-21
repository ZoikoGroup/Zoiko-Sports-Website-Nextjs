"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { altBg, line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

const EASE = [0.16, 1, 0.3, 1] as const;

// NOTE: the design shows only the first answer expanded; the remaining answers are drafted from the page copy — review before launch.
const faqs = [
  {
    q: "Is Contact Support available to everyone?",
    a: "No. The source navigation restricts it to authenticated or contracted users once the support service is live. A website visitor or account holder does not automatically have support entitlement.",
  },
  {
    q: "Can I open a support ticket now?",
    a: "No. This destination is CS0 withheld: no channel has staffing evidence, published hours and a tested, owned destination yet, so no case form or ticket route is offered today.",
  },
  {
    q: "What if I want to scope a pilot?",
    a: "Use the Scope a Pilot route — the one shared commercial intake for prospects. A pilot request is never a substitute for support intake, and support is never a second copy of it.",
  },
  {
    q: "Can support access another organization’s event records?",
    a: "No. Any future support agent would work within strict organization and event access. Support never grants cross-organization record reading, approval authority or broad account visibility.",
  },
  {
    q: "How will support contact information stay accurate?",
    a: "Only a monitored channel with a real, owned destination and schedule is ever listed as an active route. No placeholder email, phone number or chat is published, and a degraded channel is shown as held rather than left live.",
  },
];

export function ContactSupportFAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section id="contact-support-faq" className={`scroll-mt-24 ${altBg} ${sectionPad}`}>
      <div className={`${wrap} grid gap-8 lg:grid-cols-[289px_1fr] lg:gap-x-14 lg:gap-y-7`}>
        <Reveal className="lg:col-start-2">
          <SectionTitle>Contact Support questions</SectionTitle>
          <p className="mt-3 text-[15.5px] leading-[1.6] text-ink-muted">
            Twelve questions readers ask most often, answered within current evidence.
          </p>
        </Reveal>

        <Reveal className="mx-auto w-full max-w-[289px] lg:col-start-1 lg:row-start-2 lg:mx-0">
          <Photo
            src="/images/contact-support/faq-tennis-clay-backhand-run.webp"
            alt="A tennis player in a white cap and white shorts running across a clay court mid-backhand"
            sizes="289px"
            imgClassName="object-center"
            className="aspect-[289/330] w-full rounded-[10px]"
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
