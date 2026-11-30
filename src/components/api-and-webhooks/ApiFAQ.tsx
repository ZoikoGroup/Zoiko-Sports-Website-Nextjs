"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { divider, line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

const EASE = [0.16, 1, 0.3, 1] as const;

// NOTE: the design only shows the first answer; the others are drafted from the page copy — review before launch.
const faqs = [
  {
    q: "Does Zoiko Sports currently offer a public API?",
    a: "The source materials do not confirm a released public API. Any proposed technical connection would require validation of the specific records, permission model, implementation, support responsibilities and commercial scope before it could be described as available.",
  },
  {
    q: "Is a webhook delivery the same as someone acknowledging a message?",
    a: "No. A delivered event is a transport-level fact. A human acknowledgment and an authorized competition or venue decision are recorded separately, with their own timestamps.",
  },
  {
    q: "Which sports and event data can be exchanged?",
    a: "No general catalogue is confirmed. Candidate event and record categories, field ownership and recipients are scoped per pilot. Live scores, athlete records, medical data and federation feeds stay out of scope.",
  },
  {
    q: "Can Zoiko Sports connect to existing scheduling systems?",
    a: "Not by default. Existing systems are assessed in a staffed pilot-scoping conversation, and any exchange is built and tested in an isolated sandbox before it could run in an agreed, bounded pilot.",
  },
  {
    q: "What happens when an event delivery fails?",
    a: "Any future design would use bounded retries with backoff, an idempotency key so duplicates never re-trigger a decision, and review of exhausted deliveries — not a guarantee of exactly-once delivery.",
  },
  {
    q: "How are personal data and credentials protected?",
    a: "No credential, secret or callback URL is collected on this page. Data minimization, signed delivery, receiver verification and credential lifecycle are requirements to prove before any activation.",
  },
  {
    q: "How do we discuss API or webhook requirements?",
    a: "Use Discuss Integration Requirements to tell us which organizations, events and records are involved. It routes to one shared review — never an automatic credential, endpoint or access grant.",
  },
];

export function ApiFAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section className={`bg-white ${divider} ${sectionPad}`}>
      <div className={`${wrap} grid gap-10 lg:grid-cols-[298px_1fr] lg:gap-7`}>
        <Reveal className="lg:col-start-2">
          <SectionTitle>Questions about APIs &amp; Webhooks</SectionTitle>
        </Reveal>

        <Reveal className="mx-auto w-full max-w-[298px] lg:row-start-2 lg:mx-0">
          <Photo
            src="/images/api-and-webhooks/faq-badminton-smash.webp"
            alt="A badminton player in a blue shirt reaching overhead for a smash"
            sizes="298px"
            className="aspect-[298/464] w-full"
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
                    className={`w-full text-left font-heading text-[15.5px] font-semibold text-ink transition-colors duration-300 hover:text-brand-blue ${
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
