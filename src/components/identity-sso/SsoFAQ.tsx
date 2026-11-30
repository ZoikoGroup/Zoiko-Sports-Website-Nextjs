"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { altBg, divider, line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

const EASE = [0.16, 1, 0.3, 1] as const;

// NOTE: the design only shows the first answer; the others are drafted from the page copy — review before launch.
const faqs = [
  {
    q: "Does Zoiko Sports currently offer enterprise single sign-on?",
    a: "Identity & SSO is a gated integration topic, not a verified available capability. Any supported method, market or deployment requires a separate technical and commercial approval.",
  },
  {
    q: "Is SCIM user provisioning included?",
    a: "No. SCIM-style provisioning is an unassessed option. Any lifecycle sync would need to be validated, with a local revocation override, and agreed in a written pilot scope.",
  },
  {
    q: "Does logging in grant access to every event organization?",
    a: "No. Authentication and authorization are two independent checks. A person can sign in successfully and still be denied every request outside their organization, event and role.",
  },
  {
    q: "Can an identity provider group automatically give administrator access?",
    a: "No. An identity provider group claim never becomes an admin role without local review and an explicit allowlist.",
  },
  {
    q: "Can Zoiko Sports guarantee MFA or a particular security certification?",
    a: "No MFA guarantee or security certification follows from this page. Authentication policy is reviewed and evidenced per deployment.",
  },
  {
    q: "How do we scope identity requirements for a pilot?",
    a: "Use Discuss Your Identity Requirements to tell us which identity provider, organizations and event context are involved today. Never send credentials, certificates, tokens or directory exports through a public form.",
  },
  {
    q: "Does this change who can approve venue or competition decisions?",
    a: "No. Signing in cannot approve fixture starts, declare venue safety or replace a domain approver. Those decisions remain with the authorized human duty holders.",
  },
];

export function SsoFAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section className={`${altBg} ${divider} ${sectionPad}`}>
      <div className={`${wrap} grid gap-10 lg:grid-cols-[318px_1fr] lg:gap-8`}>
        <Reveal className="lg:col-start-2">
          <SectionTitle>Questions about Identity &amp; SSO</SectionTitle>
        </Reveal>

        <Reveal className="mx-auto w-full max-w-[318px] lg:row-start-2 lg:mx-0">
          <Photo
            src="/images/sso/faq-baseball-batter-37.webp"
            alt="A baseball player in a grey number 37 uniform standing at the plate with his bat resting down"
            sizes="318px"
            className="aspect-[318/439] w-full"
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
