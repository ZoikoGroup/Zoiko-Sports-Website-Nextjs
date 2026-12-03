import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { altBg, divider, Lead, sectionPad, SectionTitle, wrap } from "./shared";

const states = [
  {
    title: "Verified",
    text: "Publish the precise bounded statement, its owner, source and review date.",
  },
  {
    title: "Qualified / partial",
    text: "Publish the supported subset with its limits — never shown as a full badge.",
  },
  {
    title: "Unknown / under review",
    text: "State plainly that scoped review is in progress; no claim of a positive result.",
  },
  {
    title: "Planned / gated",
    text: "Keep the route reserved and the capability unlinked until it is released.",
  },
  {
    title: "Withdrawn / expired",
    text: "Remove or replace the statement promptly and retain a controlled audit record.",
  },
];

export function ClaimStates() {
  return (
    <section className={`${altBg} ${divider} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[780px]">
          <SectionTitle className="max-w-[760px]">Five claim states, applied to every statement on this page.</SectionTitle>
          <Lead className="mt-4">
            Before a sentence about a framework or attestation is published, it is classified. The state determines what
            can be said publicly, and what evidence has to exist behind it — never a single &quot;compliant&quot;
            status.
          </Lead>
        </Reveal>

        <RevealGroup className="mt-9 grid gap-1 sm:grid-cols-2 lg:grid-cols-5">
          {states.map((s) => (
            <RevealItem
              key={s.title}
              className="h-full border border-t-2 border-brand-yellow/70 border-t-brand-yellow bg-white px-5 py-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-24px_rgba(29,20,51,0.35)]"
            >
              <h3 className="font-heading text-[15px] font-semibold text-ink">{s.title}</h3>
              <p className="mt-2 text-[13px] leading-[1.6] text-ink-muted">{s.text}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
