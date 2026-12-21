"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { altBg, line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

const EASE = [0.16, 1, 0.3, 1] as const;

// NOTE: the Figma design shows the first answer expanded; the remaining answers are drafted from the page copy — review before launch.
const faqs = [
  {
    q: "Does Zoiko Sports currently run webinars?",
    a: "The supplied website specifications do not confirm an active webinar or events program. Events & Webinars is a gated navigation destination that can be published only after an active program, specific sessions and operational support are verified.",
  },
  {
    q: "Is joining a webinar the same as joining the Zoiko Sports platform?",
    a: "No. Registering for, being invited to or attending a session never creates a product login, organizational role or tenant membership. Platform access is granted separately, by the authorized people in your organization.",
  },
  {
    q: "Will webinars be recorded?",
    a: "Only where a session says so. A recording publishes on demand only once it is rights-cleared, captioned and reviewed, with a version and date — and any recording notice is shown before you register.",
  },
  {
    q: "How will event times be shown internationally?",
    a: "Each session stores a UTC instant and its IANA time zone, tested across daylight-saving transitions, so the date, time zone and status are always shown together and unambiguously.",
  },
  {
    q: "Can my organization request a private briefing?",
    a: "You can describe the coordination question you want discussed through the Scope a Pilot intake below. A request is not a commitment to schedule — any invitation-only briefing still passes the same host, rights and access gate.",
  },
  {
    q: "Is a future event page evidence of released Zoiko Sports features?",
    a: "No. A product demonstration discusses released, approved surfaces only, and an event page never stands in for proof of a feature, pilot capacity or general availability.",
  },
];

export function EventsFAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section id="events-faq" className={`scroll-mt-24 ${altBg} ${sectionPad}`}>
      <div className={`${wrap} grid gap-8 lg:grid-cols-[289px_1fr] lg:gap-x-6 lg:gap-y-7`}>
        <Reveal className="lg:col-start-2">
          <SectionTitle>Events &amp; Webinars questions</SectionTitle>
          <p className="mt-3 text-[15.5px] leading-[1.6] text-ink-muted">
            Twelve questions visitors ask most often, answered within current evidence.
          </p>
        </Reveal>

        <Reveal className="mx-auto w-full max-w-[289px] lg:col-start-1 lg:row-start-2 lg:mx-0">
          <Photo
            src="/images/events-webinars/faq-javelin-thrower-olympic-track.webp"
            alt="A javelin thrower in a red top bracing to release the javelin on a purple stadium track"
            sizes="289px"
            imgClassName="object-center"
            className="aspect-[289/388] w-full rounded-[10px]"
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
