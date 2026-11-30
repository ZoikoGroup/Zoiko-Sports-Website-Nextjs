import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { altBg, cream, divider, Lead, line, sectionPad, SectionTitle, wrap } from "./shared";

const sections = [
  { name: "Overview", covers: "Scope, supported interfaces and version coverage.", status: "Hidden until released" },
  {
    name: "Authentication & authorization",
    covers: "Principal, organization, event, role, record and action checks.",
    status: "Hidden until released",
  },
  {
    name: "API reference",
    covers: "Method, path, parameters, rights and typed errors per operation.",
    status: "Unpublished — no contract yet",
  },
  {
    name: "Webhook reference",
    covers: "Event names, delivery states and verification method.",
    status: "Unpublished — no contract yet",
  },
  {
    name: "Errors & recovery",
    covers: "Typed error codes, retry and idempotency guidance.",
    status: "Unpublished — no contract yet",
  },
  { name: "Changelog", covers: "Versioned release notes with approval provenance.", status: "Hidden until first release" },
  { name: "Support", covers: "Staffed contact route and response policy, if approved.", status: "Hidden until staffed" },
];

const withheld = [
  {
    title: "No API key button",
    text: "A credential-creation control never appears without a tested identity service behind it.",
    rule: "Withheld until backed",
  },
  {
    title: "No live Run action",
    text: "No public request runner can call production — a sandbox would need its own audited approval.",
    rule: "Sandbox-only, if ever built",
  },
  {
    title: "No status spoofing",
    text: "API Status stays a separate, hidden destination until a monitored service exists.",
    rule: "No invented uptime",
  },
  {
    title: "No real records",
    text: "Sample payloads use fictional organizations, athletes and venues only.",
    rule: "Scanned before publish",
  },
];

const th = "px-4 py-3.5 text-left text-[10.5px] font-semibold uppercase tracking-[0.1em] text-ink/45";
const td = "px-4 py-4 text-[13.5px]";

export function DocSections() {
  return (
    <section className={`${altBg} ${divider} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[770px]">
          <SectionTitle>Seven documentation sections, hidden until evidenced.</SectionTitle>
          <Lead className="mt-4">
            Each section is invisible rather than shown empty. A section appears only once its own technical, security
            and editorial signatures are complete.
          </Lead>
        </Reveal>

        <Reveal delay={0.1} className={`mt-8 overflow-x-auto rounded-xl border ${line} bg-white`}>
          <table className="w-full min-w-[640px] border-collapse">
            <thead className={cream}>
              <tr>
                <th scope="col" className={`${th} w-[30%]`}>
                  Section
                </th>
                <th scope="col" className={`${th} border-l ${line}`}>
                  What it would cover
                </th>
                <th scope="col" className={`${th} border-l ${line} w-[27%]`}>
                  Status
                </th>
              </tr>
            </thead>
            <tbody>
              {sections.map((s) => (
                <tr key={s.name} className={`border-t ${line} transition-colors duration-300 hover:bg-[#FAF9F5]`}>
                  <th scope="row" className={`${td} text-left font-heading font-semibold text-ink`}>
                    {s.name}
                  </th>
                  <td className={`${td} border-l ${line} text-ink-muted`}>{s.covers}</td>
                  <td className={`${td} border-l ${line} text-[12.5px] font-semibold text-ink/45`}>{s.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>

        <RevealGroup className="mt-7 grid sm:grid-cols-2 lg:grid-cols-4">
          {withheld.map((w) => (
            <RevealItem
              key={w.title}
              className={`flex h-full flex-col rounded-xl border ${line} bg-white px-5 py-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-24px_rgba(29,20,51,0.35)]`}
            >
              <h3 className="font-heading text-[15px] font-semibold text-ink">{w.title}</h3>
              <p className="mt-1.5 text-[13px] leading-[1.55] text-ink-muted">{w.text}</p>
              <p className="mt-2 text-[10.5px] font-semibold uppercase tracking-[0.1em] text-ink/45">{w.rule}</p>
            </RevealItem>
          ))}
        </RevealGroup>

        <p className="mt-8 text-[12.5px] text-ink/45">
          API Status is a separate, independently gated destination — it is never used as an availability badge for
          this documentation.
        </p>
      </div>
    </section>
  );
}
