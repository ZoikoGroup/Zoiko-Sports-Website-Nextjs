import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { altBg, cream, divider, Lead, line, sectionPad, SectionTitle, wrap } from "./shared";

const safeguards = [
  {
    name: "Unknown-first rollup",
    requires: "Component state defaults to Unknown on missing, stale or unauthenticated measurement — never healthy.",
    status: "Required before G1",
  },
  {
    name: "Synthetic-data isolation",
    requires: "Every preview or sample stamped “synthetic specimen” and blocked from the public CMS.",
    status: "Required before G1",
  },
  {
    name: "Public-safe component naming",
    requires: "Internal endpoints, tenant IDs and hosts replaced with approved customer-readable labels.",
    status: "Required before G2",
  },
  {
    name: "Dual-control publication",
    requires: "SRE drafts, a named incident-communications approver publishes, Security can veto.",
    status: "Required before G3",
  },
];

const boundaries = [
  {
    title: "No uptime without a denominator",
    text: "An availability percentage never appears until sampling method and exclusions are signed.",
    rule: "SLA-free by default",
  },
  {
    title: "No System Status conflation",
    text: "API Status and the Trust/Support /status utility stay separately scoped, never redirected into one badge.",
    rule: "Independent registries",
  },
  {
    title: "No real-time promise",
    text: "No live refresh timer, auto-polling claim or guaranteed update cadence appears without staffed coverage.",
    rule: "Freshness disclosed, not promised",
  },
  {
    title: "No silent healthy default",
    text: "Zero monitored components is shown as unverified, never an empty green “all systems operational” banner.",
    rule: "Conservative rollup always",
  },
];

const th = "px-4 py-3.5 text-left text-[10.5px] font-semibold uppercase tracking-[0.1em] text-ink/45";
const td = "px-4 py-4 align-top text-[13.5px]";

export function Safeguards() {
  return (
    <section className={`${altBg} ${divider} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[790px]">
          <SectionTitle className="max-w-[720px]">Every safeguard is a requirement to prove, not a badge.</SectionTitle>
          <Lead className="mt-4">
            No credential, secret or customer identity is collected or shown on this page. The rules below govern what
            any future release must prove before it can go live.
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
              <p className="mt-1.5 flex-1 text-[13px] leading-[1.55] text-ink-muted">{b.text}</p>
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
