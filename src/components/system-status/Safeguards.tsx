import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { altBg, cream, Lead, line, sectionPad, SectionTitle, wrap } from "./shared";

const safeguards = [
  {
    name: "Unknown-first rollup",
    requires: "Component state defaults to Unknown on missing, stale or unauthenticated measurement — never healthy.",
    status: "Required before SS1",
  },
  {
    name: "Synthetic-data isolation",
    requires: "Every preview or sample stamped “synthetic specimen” and blocked from the public CMS.",
    status: "Required before SS1",
  },
  {
    name: "Public-safe component naming",
    requires: "Internal endpoints, tenant IDs and hosts replaced with approved customer-readable labels.",
    status: "Required before SS1",
  },
  {
    name: "Dual-control publication",
    requires: "An incident lead drafts, a named publisher approves, Security can veto.",
    status: "Required before SS1",
  },
];

const boundaries = [
  {
    title: "No uptime without a denominator",
    text: "An availability percentage never appears until sampling method and exclusions are signed.",
    rule: "SLA-FREE BY DEFAULT",
  },
  {
    title: "No API Status conflation",
    text: "System Status and Integrations API Status stay separately scoped, never redirected into one badge.",
    rule: "INDEPENDENT REGISTRIES",
  },
  {
    title: "No real-time promise",
    text: "No live refresh timer, auto-polling claim or guaranteed update cadence appears without staffed coverage.",
    rule: "FRESHNESS DISCLOSED, NOT PROMISED",
  },
  {
    title: "No silent healthy default",
    text: "Zero monitored components is shown as unverified, never an empty green “all systems operational” banner.",
    rule: "CONSERVATIVE ROLLUP ALWAYS",
  },
];

const th = "px-4 py-3.5 text-left text-[11px] font-bold uppercase tracking-[0.055em] text-[#9C96A8]";
const td = "px-4 py-4 align-top text-[13.5px] leading-[1.5]";

export function Safeguards() {
  return (
    <section className={`${altBg} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[790px]">
          <SectionTitle>Every safeguard is a requirement to prove, not a badge.</SectionTitle>
          <Lead className="mt-3.5">
            No credential, secret or customer identity is collected or shown on this page. The rules below govern what
            any future release must prove before it can go live.
          </Lead>
        </Reveal>

        <Reveal delay={0.1} className={`mt-7 overflow-x-auto rounded-[14px] border ${line} bg-white`}>
          <table className="w-full min-w-[680px] border-collapse">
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
                <tr key={s.name} className="border-t border-[#ECE8E0] transition-colors duration-300 hover:bg-[#FAF9F5]">
                  <th scope="row" className={`${td} text-left font-heading font-bold text-[#24163A]`}>
                    {s.name}
                  </th>
                  <td className={`${td} border-l border-[#ECE8E0] text-ink-muted`}>{s.requires}</td>
                  <td className={`${td} border-l border-[#ECE8E0] text-[13px] font-bold text-[#9C96A8]`}>
                    {s.status}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>

        <RevealGroup className="mt-7 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {boundaries.map((b) => (
            <RevealItem
              key={b.title}
              className={`flex h-full flex-col rounded-[14px] border ${line} bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-24px_rgba(29,20,51,0.35)]`}
            >
              <h3 className="font-heading text-[14.5px] font-bold text-[#24163A]">{b.title}</h3>
              <p className="mt-2 flex-1 text-[13px] leading-[1.5] text-ink-muted">{b.text}</p>
              <p className="mt-3 text-[11px] font-bold uppercase tracking-[0.045em] text-[#9C96A8]">{b.rule}</p>
            </RevealItem>
          ))}
        </RevealGroup>

        <p className="mt-7 text-[12.5px] text-[#9C96A8]">
          No safeguard above is bypassed silently — every exception routes to a named human reviewer.
        </p>
      </div>
    </section>
  );
}
