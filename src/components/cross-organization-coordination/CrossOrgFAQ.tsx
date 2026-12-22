"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { altBg, line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

const EASE = [0.16, 1, 0.3, 1] as const;

// NOTE: the Figma design shows the first two answers expanded; answers 3–6 are drafted from the page copy — review before launch.
const faqs = [
  {
    q: "Can all participating organizations see the same information?",
    a: "No. The proposed model scopes access to the organization, event, role and particular record. Public claims about this control require verified server-side tests.",
  },
  {
    q: "Can a venue approve changes to a competition fixture?",
    a: "Not simply by participating. The relevant sporting or competition authority must approve such a change. The venue may contribute required input or concurrence.",
  },
  {
    q: "Does an update being sent mean it was acknowledged?",
    a: "No. Publishing a shared approved fact and recording a recipient’s acknowledgment are separate handoff stages with separate records. Failed deliveries remain marked failed or unknown for manual follow-up.",
  },
  {
    q: "What happens if a club or venue stops participating?",
    a: "When an organization stops participating, its access is revoked under the agreed policy while organization-scoped boundaries and record provenance remain governed by agreement.",
  },
  {
    q: "Can the platform integrate with existing scheduling or venue tools?",
    a: "System connections and data imports are agreed per scoped pilot or deployment rather than assumed automatically, keeping each organization’s permissions explicit.",
  },
  {
    q: "How can we scope a coordination pilot?",
    a: "Use the pilot scoping page to describe your event, fixture block, participating organizations and coordination handoffs so scope and responsibilities can be agreed upfront.",
  },
];

export function CrossOrgFAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section className={`${altBg} ${sectionPad}`}>
      <div className={`${wrap} grid gap-8 lg:grid-cols-[239px_1fr] lg:items-start lg:gap-10`}>
        <Reveal className="mx-auto w-full max-w-[239px] lg:mx-0 lg:mt-16">
          <Photo
            src="/images/cross-organization-coordination/faq-javelin-runway.webp"
            alt="An athlete in a red top releasing a javelin from a blue runway"
            sizes="239px"
            imgClassName="object-center"
            className="aspect-[239/471] w-full"
          />
        </Reveal>

        <Reveal delay={0.1}>
          <SectionTitle>Questions.</SectionTitle>

          <ul className={`mt-7 border-t ${line}`}>
            {faqs.map((f, i) => {
              const isOpen = open === i;
              const panelId = `${baseId}-panel-${i}`;
              return (
                <li key={f.q} className={`border-b ${line}`}>
                  <button
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="w-full py-[18px] text-left font-heading text-[16.5px] font-bold leading-[1.35] text-[#24163A] transition-colors duration-300 hover:text-brand-blue"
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
                        <p className="pb-[18px] text-[15px] leading-[1.65] text-[#4A4458]">{f.a}</p>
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
