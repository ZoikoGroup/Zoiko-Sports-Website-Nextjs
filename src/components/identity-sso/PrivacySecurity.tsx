import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { altBg, divider, Lead, line, sectionPad, SectionTitle, wrap } from "./shared";

const controls = [
  {
    title: "Attribute minimization",
    text: "Only the identifiers needed for the agreed purpose are requested or stored.",
  },
  {
    title: "Revocation & session invalidation",
    text: "Local access and sessions end immediately on deprovisioning — never waiting on the remote IdP alone.",
  },
  {
    title: "Nonenumerating errors",
    text: "Login and account-lookup failures never reveal whether a person or organization is registered.",
  },
  {
    title: "No secrets in scoping",
    text: "Certificates, client secrets, tokens and directories are never collected through a public form.",
  },
];

export function PrivacySecurity() {
  return (
    <section className={`${altBg} ${divider} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[760px]">
          <SectionTitle className="max-w-[640px]">Privacy and security, assessed — not assumed.</SectionTitle>
          <Lead className="mt-4">
            No credential, certificate, metadata file or directory export appears on this page. Existing systems are
            discussed in a staffed pilot-scoping conversation only.
          </Lead>
        </Reveal>

        <RevealGroup className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {controls.map((c) => (
            <RevealItem
              key={c.title}
              className={`h-full rounded-2xl border ${line} bg-white px-6 py-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-24px_rgba(29,20,51,0.35)]`}
            >
              <h3 className="font-heading text-[15px] font-semibold text-ink">{c.title}</h3>
              <p className="mt-3 text-[13.5px] leading-[1.6] text-ink-muted">{c.text}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
