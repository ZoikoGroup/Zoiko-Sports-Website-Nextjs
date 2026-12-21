"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { altBg, line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

const EASE = [0.16, 1, 0.3, 1] as const;

// NOTE: the design shows the first two answers expanded; the remaining answers are drafted from the page copy — review before launch.
const faqs = [
  {
    q: "Where can I find careers at Zoiko Sports?",
    a: "Open roles and employment information would live on this page once Zoiko Sports has an approved, maintained hiring program. We don’t publish openings before that program and a secure way to apply both exist.",
  },
  {
    q: "How do I apply for a role?",
    a: "Use the Apply action on a specific, verified listing. We never accept applications, résumés or candidate questions through the Scope a Pilot commercial form.",
  },
  {
    q: "Are remote or hybrid roles available?",
    a: "Only a verified listing can say so. Each role states its own city, region or country and work arrangement from the role record — never inferred from a headquarters address.",
  },
  {
    q: "Are salary ranges and benefits listed?",
    a: "A complete pay range, currency and period appears only once legally cleared for that role and jurisdiction. Otherwise it is withheld, never estimated.",
  },
  {
    q: "Can I track my application on this site?",
    a: "No. This site has no application tracker. Any status updates come through the tested application destination linked from the role itself.",
  },
];

export function CareersFAQ() {
  const [open, setOpen] = useState<Set<number>>(() => new Set([0, 1]));
  const baseId = useId();

  const toggle = (i: number) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  return (
    <section id="careers-faq" className={`scroll-mt-24 ${altBg} ${sectionPad}`}>
      <div className={`${wrap} grid gap-8 lg:grid-cols-[300px_1fr] lg:gap-x-8 lg:gap-y-7`}>
        <Reveal className="lg:col-start-2">
          <SectionTitle>Careers questions</SectionTitle>
          <p className="mt-3 text-[15.5px] leading-[1.6] text-ink-muted">
            Twelve questions candidates ask most often, answered within current evidence.
          </p>
        </Reveal>

        <Reveal className="mx-auto w-full max-w-[300px] lg:col-start-1 lg:row-start-2 lg:mx-0">
          <Photo
            src="/images/careers/faq-footballer-grey-kit-strike-ball.webp"
            alt="A footballer in a grey kit striking the ball on a grass field under a blue sky"
            sizes="300px"
            className="aspect-[300/389] w-full rounded-[10px]"
          />
        </Reveal>

        <Reveal delay={0.1} className="lg:col-start-2 lg:row-start-2">
          <ul>
            {faqs.map((f, i) => {
              const isOpen = open.has(i);
              const panelId = `${baseId}-panel-${i}`;
              return (
                <li key={f.q} className={`border-b ${line}`}>
                  <button
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggle(i)}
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
