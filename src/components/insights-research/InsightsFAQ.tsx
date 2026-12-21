"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { altBg, line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

const EASE = [0.16, 1, 0.3, 1] as const;

// NOTE: the Figma design shows the first answer expanded; the remaining answers are drafted from the page copy — review before launch.
const faqs = [
  {
    q: "What is Zoiko Sports Insights & Research?",
    a: "It is the proposed area for evidence-reviewed operational analysis and original research about coordination between the organizations that deliver sports events. An article publishes only once its authorship, sources, methods, limitations and editorial ownership are approved.",
  },
  {
    q: "Are the insights independent scientific studies?",
    a: "Not unless an article says so and shows it. Each article states its evidence type — original research, analysis, methods note or commentary — along with its author, methodology and limitations, so readers can judge its standing themselves.",
  },
  {
    q: "Do insights measure performance of Zoiko Sports?",
    a: "No. Articles analyze coordination questions across event organizations; they are not product performance claims. Any statement about a product capability or result needs its own separate evidence and approval.",
  },
  {
    q: "Can I download a dataset or research report?",
    a: "Not today. Underlying datasets stay restricted, and any future download would be added only once its rights, privacy review and scope are approved. Public readers can read and cite published articles and references.",
  },
  {
    q: "Can I request research on a specific sport or venue?",
    a: "You can describe the coordination question through the Scope a Pilot intake below. A request is not a commitment to publish — any resulting analysis still passes the same authorship, method, rights and review gate.",
  },
  {
    q: "How can I discuss a Zoiko Sports pilot?",
    a: "Use the Scope a Pilot route below — the one shared intake every article links to. We will tell you plainly what is published, what is in review and what remains open today.",
  },
];

export function InsightsFAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section id="insights-faq" className={`scroll-mt-24 ${altBg} ${sectionPad}`}>
      <div className={`${wrap} grid gap-8 lg:grid-cols-[332px_1fr] lg:gap-x-10 lg:gap-y-7`}>
        <Reveal className="lg:col-start-2">
          <SectionTitle>Insights &amp; Research questions</SectionTitle>
          <p className="mt-3 text-[15.5px] leading-[1.6] text-ink-muted">
            Twelve questions visitors ask most often, answered within current evidence.
          </p>
        </Reveal>

        <Reveal className="mx-auto w-full max-w-[332px] lg:col-start-1 lg:row-start-2 lg:mx-0">
          <Photo
            src="/images/insights-research/faq-swimmer-starting-block-dive.webp"
            alt="A swimmer in a white cap diving forward off the starting block"
            sizes="332px"
            imgClassName="object-center"
            className="aspect-[332/403] w-full rounded-[10px]"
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
