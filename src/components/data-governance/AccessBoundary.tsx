import { Fragment } from "react";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { cream, divider, Lead, line, sectionPad, SectionTitle, wrap } from "./shared";

const chain = ["Organization", "Event", "Role", "Record", "Action", "Decision"];

const principles = [
  {
    title: "Scoped by design",
    text: "Visibility follows organization, event and role — never a blanket cross-organization view.",
  },
  {
    title: "Responsibility is explicit, not assumed",
    text: "A record contributed by more than one organization keeps a named steward and written scope, or is shown as unresolved.",
  },
  {
    title: "Evidence before assertion",
    text: "A retention period, export path or deletion workflow is published only once backed by approved contract or test evidence.",
  },
  {
    title: "Human authority over sporting decisions",
    text: "A record, acknowledgment or approval documents a decision; it never substitutes for the authorized person who makes it.",
  },
];

const roles = [
  {
    role: "League / organizer",
    view: "Own organization and event scope",
    propose: "Yes",
    decide: "Competition decisions, if contract-verified",
    export: "Assessed per agreement",
  },
  {
    role: "Venue operator",
    view: "Venue-scoped records only",
    propose: "Yes",
    decide: "Venue and safety decisions, if contract-verified",
    export: "Assessed per agreement",
  },
  {
    role: "Club",
    view: "Own club scope only",
    propose: "Yes",
    decide: "No cross-organization authority",
    export: "Assessed per agreement",
  },
  {
    role: "Record steward",
    view: "Assigned record scope",
    propose: "Correction requests",
    decide: "No — routes to authorized decider",
    export: "No by default",
  },
];

const th = "px-4 py-4 text-left text-[10.5px] font-semibold uppercase tracking-[0.1em] text-ink/45";
const td = "px-4 py-4 align-top text-[13px] leading-[1.55]";

export function AccessBoundary() {
  return (
    <section className={`bg-white ${divider} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[780px]">
          <SectionTitle className="max-w-[760px]">
            Access follows organization, event and role — never the platform alone.
          </SectionTitle>
          <Lead className="mt-4">
            Every request would be considered against organization, event, role, record and action before anything is
            shown or changed. A diagram is not proof of server-side enforcement — that evidence is separately gated.
          </Lead>
        </Reveal>

        <Reveal delay={0.1} className={`mt-9 rounded-xl border ${line} ${cream} px-5 py-7 sm:px-7`}>
          <ol className="flex flex-wrap items-center gap-x-2 gap-y-3" aria-label="Access evaluation order">
            {chain.map((step, i) => (
              <Fragment key={step}>
                <li
                  className={`rounded-full border ${line} bg-white px-4 py-2 font-heading text-[13px] font-semibold text-ink transition-colors duration-300 hover:border-brand-yellow`}
                >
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

        <RevealGroup className="mt-8 grid gap-1 sm:grid-cols-2 lg:grid-cols-4">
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

        <Reveal className="mt-14 max-w-[720px]">
          <h3 className="text-[clamp(1.2rem,1.8vw,1.4rem)] font-bold tracking-tight text-ink">
            Illustrative role × action comparison.
          </h3>
          <p className="mt-3 text-[14.5px] leading-[1.7] text-ink-muted">
            A role never receives unconditional access across every organization. Every value below is a design intent,
            pending server-side test evidence.
          </p>
        </Reveal>

        <Reveal delay={0.1} className={`mt-6 overflow-x-auto rounded-xl border ${line} bg-white`}>
          <table className="w-full min-w-[820px] border-collapse">
            <thead className={cream}>
              <tr>
                <th scope="col" className={`${th} w-[20%]`}>
                  Role
                </th>
                <th scope="col" className={`${th} border-l ${line} w-[18%]`}>
                  View
                </th>
                <th scope="col" className={`${th} border-l ${line} w-[16%]`}>
                  Propose
                </th>
                <th scope="col" className={`${th} border-l ${line} w-[24%]`}>
                  Decide
                </th>
                <th scope="col" className={`${th} border-l ${line}`}>
                  Export
                </th>
              </tr>
            </thead>
            <tbody>
              {roles.map((r) => (
                <tr key={r.role} className={`border-t ${line} transition-colors duration-300 hover:bg-[#FAF9F5]`}>
                  <th scope="row" className={`${td} text-left font-heading font-semibold text-ink`}>
                    {r.role}
                  </th>
                  <td className={`${td} border-l ${line} text-ink-muted`}>{r.view}</td>
                  <td className={`${td} border-l ${line} text-ink-muted`}>{r.propose}</td>
                  <td className={`${td} border-l ${line} text-ink-muted`}>{r.decide}</td>
                  <td className={`${td} border-l ${line} text-ink-muted`}>{r.export}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </div>
    </section>
  );
}
