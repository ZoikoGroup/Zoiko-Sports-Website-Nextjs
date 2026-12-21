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
    a: "Zoiko Sports is a sports technology platform brand operated by Zoiko Tech Inc., a Zoiko Group company. Its initial focus is the coordination of competition and venue operations. Specific product availability must be verified separately.",
  },
  {
    q: "How can a journalist contact the company?",
    a: "Use the general contact route for corporate and media enquiries. A dedicated press contact is listed here only once it is staffed, owned and approved for publication.",
  },
  {
    q: "Are product screenshots available to media?",
    a: "Not yet. No logo, photo or press-kit file currently meets the publication checklist of documented rights, current version, accessible rendition and attribution, so no media assets are offered for download.",
  },
  {
    q: "Can media publish customer or partner outcomes?",
    a: "Only outcomes the named customer or partner has approved for public use. Press & Media does not publish customer names, logos or results without that documented approval.",
  },
  {
    q: "May I describe Zoiko Sports as live in my market?",
    a: "No, unless availability in that market has been separately verified. Zoiko Sports is designed for multi-jurisdiction use subject to market readiness, and possessing a file never implies market availability.",
  },
  {
    q: "Can I request an interview with a spokesperson?",
    a: "Send interview requests through the general contact route. No named spokesperson is published yet, and any interview is subject to Corporate Communications and Legal approval.",
  },
];

export function PressFAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section id="press-media-faq" className={`scroll-mt-24 ${altBg} ${sectionPad}`}>
      <div className={`${wrap} grid gap-8 lg:grid-cols-[315px_1fr] lg:gap-x-5 lg:gap-y-7`}>
        <Reveal className="lg:col-start-2">
          <SectionTitle>Questions people ask</SectionTitle>
        </Reveal>

        <Reveal className="mx-auto w-full max-w-[315px] lg:col-start-1 lg:row-start-2 lg:mx-0">
          <Photo
            src="/images/press-media/faq-badminton-player-overhead-smash.webp"
            alt="A badminton player in a red kit leaping to play an overhead smash in an arena"
            sizes="315px"
            className="aspect-[315/393] w-full rounded-[10px]"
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
