"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { altBg, line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

const EASE = [0.16, 1, 0.3, 1] as const;

// NOTE: the Figma design shows the first answer expanded; the remaining answers are drafted from the page copy — review before launch.
const faqs = [
  {
    q: "What are Zoiko Sports Product Guides?",
    a: "Product Guides are a proposed collection of reviewed instructions for specific Zoiko Sports workflows. They may be published only where the underlying product functionality and guide content have been verified.",
  },
  {
    q: "Do guides confirm that an operation is safe?",
    a: "No. A guide describes what the reader should observe in the product. An observed step result is never an automatic operational, venue or safety conclusion — authorized people keep that authority.",
  },
  {
    q: "Will guides include screenshots?",
    a: "Only where a screenshot matches the released product version the guide was tested against. Steps stay text-first and keyboard-usable, so no information depends on an image alone.",
  },
  {
    q: "What if a button shown in a guide is missing?",
    a: "Your organization's version or role permissions may differ from the guide's stated applicability. Check the release and prerequisites on the guide, then use the owner-approved recovery route it lists rather than a workaround.",
  },
  {
    q: "Is there live technical support from the guides?",
    a: "No. Guides are self-service reference material, not a support channel. Staffed support is reserved for authenticated or contracted users through its own route.",
  },
  {
    q: "What happens to outdated instructions?",
    a: "A guide whose evidence goes stale is held and routed to a safe parent or replacement. A withdrawn guide is removed from the index, search, cache and related links the same day.",
  },
];

export function ProductGuidesFAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section id="guides-faq" className={`scroll-mt-24 ${altBg} ${sectionPad}`}>
      <div className={`${wrap} grid gap-8 lg:grid-cols-[332px_1fr] lg:gap-x-10 lg:gap-y-7`}>
        <Reveal className="lg:col-start-2">
          <SectionTitle>Product Guides questions</SectionTitle>
          <p className="mt-3 text-[15.5px] leading-[1.6] text-ink-muted">
            Twelve questions visitors ask most often, answered within current evidence.
          </p>
        </Reveal>

        <Reveal className="mx-auto w-full max-w-[332px] lg:col-start-1 lg:row-start-2 lg:mx-0">
          <Photo
            src="/images/product-guides/faq-judo-grip-throw.webp"
            alt="Two judoka in white and blue gis gripping each other as one drives in for a throw"
            sizes="332px"
            imgClassName="object-center"
            className="aspect-[332/388] w-full rounded-[10px]"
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
