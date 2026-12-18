"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { altBg, line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

const EASE = [0.16, 1, 0.3, 1] as const;

// NOTE: the design shows only the first answer expanded; the remaining answers are drafted from the page copy. Review before launch.
const faqs = [
  {
    q: "What is Zoiko Sports?",
    a: "A sports technology brand operated by Zoiko Tech Inc., a Zoiko Group company. Its initial focus is helping leagues, clubs and venues coordinate schedules, responsibilities, readiness and decisions around events.",
  },
  {
    q: "Is the platform live today?",
    a: "Zoiko Sports is being designed and scoped through pilots. What is available now and what remains in design is confirmed for each engagement during scoping, not assumed in advance.",
  },
  {
    q: "Does it work with the systems we already use?",
    a: "Integration needs are reviewed during scoping, and the approach is to integrate before replacing. No connector, partner or version is listed until it has been independently verified.",
  },
  {
    q: "What about venues with poor connectivity?",
    a: "Network conditions at each venue, and how they affect coordination, are reviewed during scoping so the pilot plan reflects the venues actually involved.",
  },
  {
    q: "What is the next step?",
    a: "Tell us about one event or a block of fixtures. We will discuss what is in scope and what is not, with no commitments assumed in advance.",
  },
];

export function PlatformFAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section id="platform-faq" className={`scroll-mt-24 ${altBg} ${sectionPad}`}>
      <div className={`${wrap} grid gap-8 lg:grid-cols-[244px_1fr] lg:gap-x-7 lg:gap-y-7 xl:px-[106px]`}>
        <Reveal className="lg:col-start-2">
          <SectionTitle>Questions, answered plainly.</SectionTitle>
        </Reveal>

        <Reveal className="mx-auto w-full max-w-[244px] lg:col-start-1 lg:row-start-2 lg:mx-0">
          <Photo
            src="/images/platform-overview/faq-judo-throw-blue-white-gi.webp"
            alt="A judoka in a white gi throwing an opponent in a blue gi overhead as a referee watches"
            sizes="244px"
            className="aspect-[244/350] w-full"
          />
        </Reveal>

        <Reveal delay={0.1} className="lg:col-start-2 lg:row-start-2">
          <ul className={`border-t ${line}`}>
            {faqs.map((f, i) => {
              const isOpen = open === i;
              const panelId = `${baseId}-panel-${i}`;
              return (
                <li key={f.q} className={`border-b ${line}`}>
                  <button
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="w-full py-[18px] text-left font-heading text-[15px] font-bold text-[#24163A] transition-colors duration-300 hover:text-brand-blue"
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
                        <p className="pb-5 text-[14px] leading-[1.7] text-ink-muted">{f.a}</p>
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
