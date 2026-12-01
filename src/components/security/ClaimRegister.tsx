import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { cream, divider, Label, Lead, line, sectionPad, SectionTitle, wrap } from "./shared";

const states = [
  { title: "Verified for stated scope", text: "Publish the exact bounded statement with its owner, scope and review date." },
  { title: "Under review", text: "State plainly that assessment is in progress; no positive result is implied." },
  { title: "Not published", text: "Keep the statement or route unlinked and gated until evidence and sign-off exist." },
];

const register = [
  {
    topic: "Identity & access",
    summary: "Account lifecycle and privilege separation are documented requirements; no SSO/MFA capability is published.",
    status: "Under review",
  },
  {
    topic: "Information handling",
    summary: "Purpose and permission principles are described; no encryption, retention or hosting-region figure is published.",
    status: "Not published",
  },
  {
    topic: "Organization & event boundary",
    summary: "Access is scoped to organization, event, role, record and action by design; server-side test evidence is pending.",
    status: "Under review",
  },
  {
    topic: "Shared operational records",
    summary: "Decision and notification ownership stays human; no cross-tenant access claim is made.",
    status: "Documented principle",
  },
  {
    topic: "Incident response",
    summary: "Reporting routes to a named function; no response-time or notification-window commitment is published.",
    status: "Not published",
  },
  {
    topic: "Reliability & continuity",
    summary: "Uptime, recovery-time and recovery-point commitments live on separate, still-reserved pages.",
    status: "Not published",
  },
];

const th = "px-4 py-4 text-left text-[10.5px] font-semibold uppercase tracking-[0.1em] text-ink/45";
const td = "px-4 py-5 align-top text-[13.5px] leading-[1.55]";

export function ClaimRegister() {
  return (
    <section className={`bg-white ${divider} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[780px]">
          <SectionTitle className="max-w-[640px]">Three claim states, applied to every statement below.</SectionTitle>
          <Lead className="mt-4">
            Before a sentence about security is published, it is classified. The state determines what can be said
            publicly, and what evidence has to exist behind it.
          </Lead>
        </Reveal>

        <RevealGroup className="mt-9 grid md:grid-cols-3">
          {states.map((s) => (
            <RevealItem
              key={s.title}
              className={`h-full border border-t-2 border-[#24173f] ${cream} px-5 py-6 transition-colors duration-300 hover:bg-white`}
            >
              <h3 className="font-heading text-[15px] font-semibold text-ink">{s.title}</h3>
              <p className="mt-2 text-[13px] leading-[1.6] text-ink-muted">{s.text}</p>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal delay={0.1} className="mt-10">
          <Label>Current claim register</Label>
          <div className={`mt-4 overflow-x-auto rounded-xl border ${line} bg-white`}>
            <table className="w-full min-w-[680px] border-collapse">
              <thead className={cream}>
                <tr>
                  <th scope="col" className={`${th} w-[26%]`}>
                    Topic
                  </th>
                  <th scope="col" className={`${th} border-l ${line}`}>
                    Public summary / limitation
                  </th>
                  <th scope="col" className={`${th} border-l ${line} w-[24%]`}>
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {register.map((r) => (
                  <tr key={r.topic} className={`border-t ${line} transition-colors duration-300 hover:bg-[#FAF9F5]`}>
                    <th scope="row" className={`${td} text-left font-heading font-semibold text-ink`}>
                      {r.topic}
                    </th>
                    <td className={`${td} border-l ${line} text-ink-muted`}>{r.summary}</td>
                    <td className={`${td} border-l ${line} text-[12.5px] font-semibold text-ink/45`}>{r.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-[12px] text-ink/45">
            No row above is a certification, audit result or SLA. An expired or withdrawn claim is removed, not left
            showing a stale date.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
