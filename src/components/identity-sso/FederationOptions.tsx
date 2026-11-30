import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { altBg, cream, divider, Lead, line, sectionPad, SectionTitle, wrap } from "./shared";

const options = [
  {
    name: "SAML",
    requires: "Tested issuer/subject trust, certificate rotation and independent security review.",
    status: "Unassessed",
  },
  {
    name: "OpenID Connect",
    requires: "Tested client/audience validation, redirect allowlists and key rotation.",
    status: "Unassessed",
  },
  {
    name: "SCIM-style provisioning",
    requires: "Validated lifecycle sync with a local revocation override.",
    status: "Unassessed",
  },
  {
    name: "Non-federated membership",
    requires: "Organization-admin managed invitations and manual review.",
    status: "Available by default",
  },
];

const boundaries = [
  {
    title: "Cross-org visibility",
    text: "A login at one organization never reveals another organization’s private records.",
    rule: "Independent check per request",
  },
  {
    title: "Role mapping",
    text: "An identity provider group claim never becomes an admin role without local review.",
    rule: "Explicit allowlist required",
  },
  {
    title: "Session trust",
    text: "A session ending on screen doesn’t mean the underlying access is revoked.",
    rule: "Server-side invalidation required",
  },
  {
    title: "Emergency access",
    text: "Any exception path is time-boxed, two-person approved and audited.",
    rule: "No silent bypass",
  },
];

const th = "px-4 py-3.5 text-left text-[10.5px] font-semibold uppercase tracking-[0.1em] text-ink/45";
const td = "px-4 py-4 text-[13.5px]";

export function FederationOptions() {
  return (
    <section className={`${altBg} ${divider} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[770px]">
          <SectionTitle>Every federation option is a hypothesis, not a badge.</SectionTitle>
          <Lead className="mt-4">
            SAML and OpenID Connect appear here only as options to evaluate. No protocol is labeled supported by
            default, and none is a live connection action.
          </Lead>
        </Reveal>

        <Reveal delay={0.1} className={`mt-8 overflow-x-auto rounded-xl border ${line} bg-white`}>
          <table className="w-full min-w-[640px] border-collapse">
            <thead className={cream}>
              <tr>
                <th scope="col" className={`${th} w-[30%]`}>
                  Option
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
              {options.map((o) => (
                <tr key={o.name} className={`border-t ${line} transition-colors duration-300 hover:bg-[#FAF9F5]`}>
                  <th scope="row" className={`${td} text-left font-heading font-semibold text-ink`}>
                    {o.name}
                  </th>
                  <td className={`${td} border-l ${line} text-ink-muted`}>{o.requires}</td>
                  <td className={`${td} border-l ${line} text-[12.5px] font-semibold text-ink/45`}>{o.status}</td>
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
          No blocking boundary above is bypassed silently — every exception routes to a named human reviewer.
        </p>
      </div>
    </section>
  );
}
