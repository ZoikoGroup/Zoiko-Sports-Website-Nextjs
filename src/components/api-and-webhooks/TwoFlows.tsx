import { Fragment } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { cream, divider, Label, Lead, line, sectionPad, SectionTitle, wrap } from "./shared";

const flows = [
  {
    label: "API request flow (proposed)",
    steps: ["Caller", "Authenticate", "Authorize org/event/role/purpose", "Validate input", "Record result"],
  },
  {
    label: "Webhook delivery flow (proposed)",
    steps: ["Eligible event", "Subscription scope", "Payload minimization", "Attempt", "Receiver outcome", "Review"],
  },
];

const guardrails = [
  "Idempotency key required",
  "Bounded retries & backoff",
  "Signed payload (proposed)",
  "Replay re-authorization",
  "Stale/out-of-order rejection",
  "Receiver-owned verification",
];

export function TwoFlows() {
  return (
    <section className={`bg-white ${divider} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[740px]">
          <SectionTitle>Two proposed flows, both server-enforced.</SectionTitle>
          <Lead className="mt-4">
            Every step below is a design requirement for future feasibility review, not a running system. Failed
            authorization would block the operation even for a syntactically valid request.
          </Lead>
        </Reveal>

        {flows.map((f, n) => (
          <Reveal key={f.label} delay={0.05 * (n + 1)} className={n === 0 ? "mt-9" : "mt-8"}>
            <Label>{f.label}</Label>
            <div className={`mt-3 rounded-2xl border ${line} ${cream} px-6 py-7`}>
              <ol className="flex flex-wrap items-center gap-x-2.5 gap-y-3">
                {f.steps.map((s, i) => (
                  <Fragment key={s}>
                    {i > 0 && (
                      <li aria-hidden className="text-[13px] text-ink/40">
                        →
                      </li>
                    )}
                    <li className="rounded-full border border-[#E3E0D6] bg-white px-4 py-2 font-heading text-[13.5px] font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-ink">
                      {s}
                    </li>
                  </Fragment>
                ))}
              </ol>
            </div>
          </Reveal>
        ))}

        <p className="mt-8 text-[13px] text-ink/45">
          Text equivalent of both proposed flow diagrams — a human approver remains separate from every step above.
        </p>

        <Reveal delay={0.1} className="mt-8">
          <Label>Required guardrails (proposed)</Label>
          <ul className="mt-4 flex flex-wrap gap-2.5">
            {guardrails.map((g) => (
              <li
                key={g}
                className={`rounded-full border ${line} ${cream} px-4 py-2 text-[13px] font-medium text-ink/80 transition-colors duration-300 hover:border-ink hover:text-ink`}
              >
                {g}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
