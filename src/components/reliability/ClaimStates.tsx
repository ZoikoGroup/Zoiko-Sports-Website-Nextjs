import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { cream, divider, Lead, line, sectionPad, SectionTitle, StatusPill, wrap } from "./shared";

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
    <section className={`border-b ${line} bg-white ${divider} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[780px]">
          <SectionTitle>Five claim states, applied to every statement on this page.</SectionTitle>
          <Lead className="mt-3.5">
            Before a sentence about reliability is published, it is classified. The state determines what can be said
            publicly, and what evidence has to exist behind it.
          </Lead>
        </Reveal>

        <RevealGroup className="mt-8 grid gap-1 sm:grid-cols-2 lg:grid-cols-5">
          {states.map((s) => (
            <RevealItem
              key={s.title}
              className={`h-full border border-[#24163A]/80 border-t-[2.4px] border-t-[#24163A] ${cream} px-5 py-6 transition-colors duration-300 hover:bg-white`}
            >
              <h3 className="font-heading text-[15px] font-extrabold text-[#24163A]">{s.title}</h3>
              <p className="mt-2 text-[13px] leading-[1.5] text-ink-muted">{s.text}</p>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal delay={0.1} className="mt-7 rounded-2xl border border-dashed border-[#CDC7BA] bg-[#F6F5F0] p-8">
          <StatusPill className="px-[11px] py-[5px] text-[11px]">
            EVIDENCE REGISTER WITHHELD — 0 PUBLISHED METRICS
          </StatusPill>
          <p className="mt-4 max-w-[900px] text-[15px] leading-[1.6] text-[#4A4458]">
            No uptime percentage, response-time figure, recovery objective or support-hours claim is currently
            published. An empty register is a deliberate default, not a claim that no operating practice exists — a
            claim is withdrawn, not left stale, once its owner can no longer stand behind it.
          </p>
          <p className="mt-4 max-w-[900px] text-[13.5px] leading-[1.6] text-[#9C96A8]">
            When approved, each public metric will name its denominator, observation window, exclusions, reviewer and
            expiry — and only after Operations, Legal and Commercial sign the applicable scope.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
