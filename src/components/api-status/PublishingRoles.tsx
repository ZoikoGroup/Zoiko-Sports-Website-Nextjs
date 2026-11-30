import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { cream, divider, Lead, line, sectionPad, SectionTitle, wrap } from "./shared";

const roles = [
  {
    title: "SRE / on-call owner (proposed)",
    text: "Classifies evidence, drafts incident detail and chooses public scope.",
    note: "Cannot publish unapproved commitments or cover gaps with green.",
  },
  {
    title: "Incident communications approver (proposed)",
    text: "Reviews customer-facing meaning, timing and dual-control publication.",
    note: "Cannot approve a P0 publication alone — dual control is required.",
  },
  {
    title: "Security / privacy reviewer",
    text: "Inspects sanitized evidence, telemetry provenance and access boundaries.",
    note: "Never reviews secrets or cross-tenant case data in the public surface.",
  },
  {
    title: "Web / SEO / A11Y release owner",
    text: "Keeps route discoverability, indexing and accessibility consistent across every surface.",
    note: "Withdraws stale routes and caches atomically — never a partial rollback.",
  },
];

export function PublishingRoles() {
  return (
    <section className={`bg-white ${divider} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[770px]">
          <SectionTitle>Publishing has named, limited roles.</SectionTitle>
          <Lead className="mt-4">
            Every status and incident task has an accountable owner and an explicit limit — not a shared editor login.
          </Lead>
        </Reveal>

        <RevealGroup className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {roles.map((r) => (
            <RevealItem
              key={r.title}
              className={`flex h-full flex-col rounded-2xl border ${line} ${cream} px-6 py-7 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_18px_40px_-24px_rgba(29,20,51,0.35)]`}
            >
              <h3 className="font-heading text-[16px] font-semibold leading-[1.35] text-ink">{r.title}</h3>
              <p className="mt-3 flex-1 text-[14px] leading-[1.6] text-ink-muted">{r.text}</p>
              <p className={`mt-4 border-t ${line} pt-4 text-[12px] italic leading-[1.55] text-ink/45`}>{r.note}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
