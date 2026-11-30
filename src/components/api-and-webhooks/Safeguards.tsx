import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { altBg, cream, divider, Lead, line, sectionPad, SectionTitle, wrap } from "./shared";

const safeguards = [
  {
    name: "Receiver verification",
    requires: "Allowlisted URL, ownership proof and anti-SSRF checks before activation.",
    status: "Unassessed",
  },
  {
    name: "Signed delivery",
    requires: "Signature and timestamp/replay-window validation on every attempt.",
    status: "Unassessed",
  },
  {
    name: "Credential lifecycle",
    requires: "Create, rotate and revoke with immediate denial after revocation.",
    status: "Unassessed",
  },
  {
    name: "Data minimization",
    requires: "Field-level allowlist, classification and retention review before any payload.",
    status: "Unassessed",
  },
];

const boundaries = [
  {
    title: "Cross-org isolation",
    text: "An organizer credential never reads or writes another organization’s records.",
    rule: "Independent check per request",
  },
  {
    title: "Idempotent delivery",
    text: "A duplicate event is detected and does not re-trigger a decision or notification.",
    rule: "Explicit dedupe key required",
  },
  {
    title: "Versioned contracts",
    text: "Schema changes are reviewed and old consumers fail safely, not silently.",
    rule: "Compatibility gate required",
  },
  {
    title: "Bounded retention",
    text: "Delivery logs and payloads follow a documented, minimal retention policy.",
    rule: "No open-ended storage",
  },
];

const th = "px-4 py-3.5 text-left text-[10.5px] font-semibold uppercase tracking-[0.1em] text-ink/45";
const td = "px-4 py-4 text-[13.5px]";

export function Safeguards() {
  return (
    <section className={`${altBg} ${divider} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[770px]">
          <SectionTitle>Every safeguard is a requirement to prove, not a badge.</SectionTitle>
          <Lead className="mt-4">
            No credential, secret or callback URL is collected on this page. Receiver verification, signing and data
            minimization are future internal design requirements, reviewed before any activation.
          </Lead>
        </Reveal>

        <Reveal delay={0.1} className={`mt-8 overflow-x-auto rounded-xl border ${line} bg-white`}>
          <table className="w-full min-w-[640px] border-collapse">
            <thead className={cream}>
              <tr>
                <th scope="col" className={`${th} w-[30%]`}>
                  Safeguard
                </th>
                <th scope="col" className={`${th} border-l ${line}`}>
                  What it would require
                </th>
                <th scope="col" className={`${th} border-l ${line} w-[27%]`}>
                  Status
                </th>
              </tr>
            </thead>
            <tbody>
              {safeguards.map((s) => (
                <tr key={s.name} className={`border-t ${line} transition-colors duration-300 hover:bg-[#FAF9F5]`}>
                  <th scope="row" className={`${td} text-left font-heading font-semibold text-ink`}>
                    {s.name}
                  </th>
                  <td className={`${td} border-l ${line} text-ink-muted`}>{s.requires}</td>
                  <td className={`${td} border-l ${line} text-[12.5px] font-semibold text-ink/45`}>{s.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>

        <RevealGroup className="mt-7 grid sm:grid-cols-2 lg:grid-cols-4">
          {boundaries.map((b) => (
            <RevealItem
              key={b.title}
              className={`flex h-full flex-col rounded-xl border ${line} bg-white px-5 py-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-24px_rgba(29,20,51,0.35)]`}
            >
              <h3 className="font-heading text-[15px] font-semibold text-ink">{b.title}</h3>
              <p className="mt-1.5 text-[13px] leading-[1.55] text-ink-muted">{b.text}</p>
              <p className="mt-2 text-[10.5px] font-semibold uppercase tracking-[0.1em] text-ink/45">{b.rule}</p>
            </RevealItem>
          ))}
        </RevealGroup>

        <p className="mt-8 text-[12.5px] text-ink/45">
          No safeguard above is bypassed silently — every exception routes to a named human reviewer.
        </p>
      </div>
    </section>
  );
}
