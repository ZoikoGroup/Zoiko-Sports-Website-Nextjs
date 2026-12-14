"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { altBg, line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

const EASE = [0.16, 1, 0.3, 1] as const;

// NOTE: the design shows only the first answer expanded; the remaining answers are drafted from the page copy — review before launch.
const faqs = [
  {
    q: "What is the Zoiko Sports Newsroom?",
    a: "It is the planned destination for official Zoiko Sports company announcements and related approved media resources. It should appear publicly only while an active, verified editorial program exists.",
  },
  {
    q: "How will publication dates be shown?",
    a: "Every story shows its published and updated dates separately. A draft or embargo date never doubles as a news date, and any substantive correction carries its own date and summary.",
  },
  {
    q: "Can I download Zoiko Sports brand or press assets?",
    a: "Not from the Newsroom. Approved brand and media assets belong to the separately gated Press & Media page, each with its own license and usage terms.",
  },
  {
    q: "Does an announcement mean Zoiko Sports is available in my country?",
    a: "No. An announcement or office location never by itself confirms market, pricing or product availability. Availability is confirmed only through a scoped engagement.",
  },
  {
    q: "Will Newsroom publish customer stories or pilot results?",
    a: "No. Customer proof points publish only on Customer Stories, with recorded customer permission. Newsroom links to them rather than restating them as verified news.",
  },
  {
    q: "How can my organization discuss a pilot?",
    a: "Use Scope a Pilot to describe your event, venues and operating model. A pilot conversation never depends on, or is announced through, a Newsroom story.",
  },
];

export function NewsroomFAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section id="newsroom-faq" className={`scroll-mt-24 ${altBg} ${sectionPad}`}>
      <div className={`${wrap} grid gap-8 lg:grid-cols-[289px_1fr] lg:gap-x-14 lg:gap-y-7`}>
        <Reveal className="lg:col-start-2">
          <SectionTitle>Newsroom questions</SectionTitle>
          <p className="mt-3 text-[15.5px] leading-[1.6] text-ink-muted">
            Twelve questions readers ask most often, answered within current evidence.
          </p>
        </Reveal>

        <Reveal className="mx-auto w-full max-w-[289px] lg:col-start-1 lg:row-start-2 lg:mx-0">
          <Photo
            src="/images/newsroom/faq-baseball-pitcher-orange-jersey-high-kick.webp"
            alt="A baseball pitcher in an orange jersey and striped socks mid-delivery with his back leg kicked high"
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
