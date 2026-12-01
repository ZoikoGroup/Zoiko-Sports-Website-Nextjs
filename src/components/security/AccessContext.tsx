import { Fragment } from "react";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { cream, divider, Lead, line, sectionPad, SectionTitle, wrap } from "./shared";

const chain = ["Organization", "Event", "Role", "Record", "Action", "Decision"];

const principles = [
  {
    title: "Scoped by design",
    text: "Sharing is scoped to organization, role and event responsibility — never a blanket account-wide view.",
  },
  {
    title: "Deny by default",
    text: "An unknown input or unresolved policy results in denial, never an inferred permission.",
  },
  {
    title: "Evidence before assertion",
    text: "A control is described publicly only after it is built, reviewed and owned — never in advance of it.",
  },
  {
    title: "Auditable responsibility",
    text: "Where a workflow supports it, the acting person, organization and time are preserved alongside a decision.",
  },
  {
    title: "Human authority preserved",
    text: "Venue, safety, medical and competition decisions stay with authorized people and organizations, always.",
  },
];

export function AccessContext() {
  return (
    <section className={`bg-white ${divider} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[780px]">
          <SectionTitle className="max-w-[680px]">
            Access is evaluated in context — never granted by the platform alone.
          </SectionTitle>
          <Lead className="mt-4">
            Every request is considered against organization, event, role, record and action before anything is shown
            or changed. Signing in proves identity; it does not by itself authorize a cross-organization view or a
            safety decision.
          </Lead>
        </Reveal>

        <Reveal delay={0.1} className={`mt-9 rounded-xl border ${line} ${cream} px-5 py-7 sm:px-7`}>
          <ol className="flex flex-wrap items-center gap-x-2 gap-y-3" aria-label="Access evaluation order">
            {chain.map((step, i) => (
              <Fragment key={step}>
                <li className={`rounded-full border ${line} bg-white px-4 py-2 font-heading text-[13px] font-semibold text-ink transition-colors duration-300 hover:border-brand-yellow`}>
                  {step}
                </li>
                {i < chain.length - 1 && (
                  <li aria-hidden className="text-[13px] text-ink/35">
                    →
                  </li>
                )}
              </Fragment>
            ))}
          </ol>
        </Reveal>

        <RevealGroup className="mt-8 grid gap-1 sm:grid-cols-2 lg:grid-cols-5">
          {principles.map((p) => (
            <RevealItem
              key={p.title}
              className="h-full border border-t-2 border-brand-yellow/70 border-t-brand-yellow bg-white px-5 py-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-24px_rgba(29,20,51,0.35)]"
            >
              <h3 className="font-heading text-[14.5px] font-semibold text-ink">{p.title}</h3>
              <p className="mt-2 text-[13px] leading-[1.6] text-ink-muted">{p.text}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
