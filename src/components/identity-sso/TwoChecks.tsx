import { Fragment } from "react";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { cream, divider, Lead, line, sectionPad, SectionTitle, wrap } from "./shared";

const chain = ["Principal", "Organization", "Event", "Role", "Record", "Action"];

const principles = [
  { title: "Least privilege", text: "Only the access a role explicitly requires is ever granted." },
  {
    title: "Deny by default",
    text: "An unknown input or unavailable policy always results in denial, never inferred permission.",
  },
  {
    title: "Explicit acting context",
    text: "Acting organization and event are always visible, never silently assumed.",
  },
  { title: "Expiry & revocation", text: "Every grant and session has a defined end, enforced on the server." },
  {
    title: "Auditable decisions",
    text: "Who changed what, when and why is recorded separately from authentication.",
  },
];

export function TwoChecks() {
  return (
    <section id="two-layer-model" className={`scroll-mt-24 bg-white ${divider} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[770px]">
          <SectionTitle>Two independent checks, never one.</SectionTitle>
          <Lead className="mt-4">
            Authentication proves the principal; authorization separately resolves organization, event, role, record
            and action. A person can sign in successfully and still be denied every protected request.
          </Lead>
        </Reveal>

        <Reveal delay={0.1} className={`mt-9 rounded-2xl border ${line} ${cream} px-6 py-7`}>
          <ol className="flex flex-wrap items-center gap-x-2.5 gap-y-3">
            {chain.map((c, i) => (
              <Fragment key={c}>
                {i > 0 && (
                  <li aria-hidden className="text-[13px] text-ink/40">
                    →
                  </li>
                )}
                <li className="rounded-full border border-[#E3E0D6] bg-white px-4 py-2 font-heading text-[13.5px] font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-ink">
                  {c}
                </li>
              </Fragment>
            ))}
          </ol>
        </Reveal>

        <p className="mt-10 text-[13px] text-ink/45">
          Text equivalent of the proposed boundary diagram — a human approver remains separate from every step above.
        </p>

        <RevealGroup className="mt-8 grid gap-1 sm:grid-cols-2 lg:grid-cols-5">
          {principles.map((p) => (
            <RevealItem
              key={p.title}
              className="h-full border border-brand-yellow/70 border-t-2 border-t-brand-yellow bg-white px-5 py-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-24px_rgba(29,20,51,0.35)]"
            >
              <h3 className="font-heading text-[15px] font-semibold text-ink">{p.title}</h3>
              <p className="mt-2.5 text-[13px] leading-[1.6] text-ink-muted">{p.text}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
