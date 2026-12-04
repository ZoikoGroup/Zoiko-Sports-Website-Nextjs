import { Fragment } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { altBg, Label, Lead, line, sectionPad, SectionTitle, wrap } from "./shared";

const rollupFlow = [
  "Observation",
  "Freshness check",
  "Component state",
  "Conservative rollup",
  "Published summary",
];

const incidentFlow = [
  "Detection",
  "Draft",
  "Dual-control review",
  "Publish",
  "Chronology update",
  "Resolution",
];

const guardrails = [
  "Unknown-first rollup",
  "Synthetic data stamped",
  "No color-only signal",
  "Dual-control publish",
  "Stale-data auto-flag",
  "Append-only corrections",
];

function FlowRow({ label, steps }: { label: string; steps: string[] }) {
  return (
    <div>
      <Label>{label}</Label>
      <div className={`mt-2.5 flex flex-wrap items-center gap-2.5 rounded-[14px] border ${line} bg-[#F6F5F0] p-7`}>
        {steps.map((step, i) => (
          <Fragment key={step}>
            <span className={`inline-flex items-center rounded-full border ${line} bg-white px-4 py-2.5 font-heading text-[13px] font-bold text-[#24163A]`}>
              {step}
            </span>
            {i < steps.length - 1 && (
              <span className="text-[16px] text-[#9C96A8]" aria-hidden>
                →
              </span>
            )}
          </Fragment>
        ))}
      </div>
    </div>
  );
}

export function ProposedFlows() {
  return (
    <section className={`${altBg} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[780px]">
          <SectionTitle>Two proposed flows, neither running today.</SectionTitle>
          <Lead className="mt-3.5">
            Every step below is a design requirement for future feasibility review. A missing or stale observation routes
            to Unknown at every stage, never to a default healthy state.
          </Lead>
        </Reveal>

        <Reveal delay={0.1} className="mt-8 space-y-6">
          <FlowRow label="Status rollup flow (proposed)" steps={rollupFlow} />
          <FlowRow label="Incident publication flow (proposed)" steps={incidentFlow} />

          <div>
            <Label>Required guardrails (proposed)</Label>
            <div className="mt-2.5 flex flex-wrap gap-2.5">
              {guardrails.map((g) => (
                <span
                  key={g}
                  className={`inline-flex items-center rounded-full border ${line} bg-[#F6F5F0] px-4 py-2.5 font-heading text-[13px] font-bold text-[#4A4458]`}
                >
                  {g}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
