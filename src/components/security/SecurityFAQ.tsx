"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { altBg, divider, Lead, line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

const EASE = [0.16, 1, 0.3, 1] as const;

// NOTE: the design only shows the first answer; the others are drafted from the page copy — review before launch.
const faqs = [
  {
    q: "What information does Zoiko Sports publish about security?",
    a: "Only facts with an approved scope and a named owner. This page distinguishes published explanations from topics that still need a scoped diligence conversation — publishing it is not itself a certification.",
  },
  {
    q: "How is information separated between organizations?",
    a: "Access is scoped by organization, event, role, record and action by design, and an unresolved policy results in denial. Server-side test evidence for this boundary is still under review.",
  },
  {
    q: "Where is data hosted?",
    a: "No hosting region is published today. A location is stated only once it is evidenced and approved — ask a scoped question if it matters for your review.",
  },
  {
    q: "Can we request security documentation?",
    a: "Yes, through Ask a Security Question. A named owner reviews each request and tells you plainly what can be shared, what is under review and what is not available.",
  },
  {
    q: "How are security incidents communicated?",
    a: "Reporting routes to a named function, and only what Security and Legal approve is disclosed. No response-time or notification-window commitment is published.",
  },
  {
    q: "Are third-party integrations or SSO supported?",
    a: "No SSO or MFA capability is published. Integration and identity-federation categories are under review and described only once they are released.",
  },
];

export function SecurityFAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section id="security-faq" className={`scroll-mt-24 ${altBg} ${divider} ${sectionPad}`}>
      <div className={`${wrap} grid gap-10 lg:grid-cols-[323px_1fr] lg:gap-8`}>
        <Reveal className="lg:col-start-2">
          <SectionTitle>Security diligence questions</SectionTitle>
          <Lead className="mt-3 text-[14.5px]">
            Twelve questions security and procurement reviewers ask most often, answered within current evidence.
          </Lead>
        </Reveal>

        <Reveal className="mx-auto w-full max-w-[323px] lg:row-start-2 lg:mx-0">
          <Photo
            src="/images/security/faq-baseball-pitcher.webp"
            alt="A baseball pitcher in a grey road uniform looking up from the mound, glove in hand"
            sizes="323px"
            className="aspect-[323/406] w-full"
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
