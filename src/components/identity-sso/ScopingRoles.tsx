import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { cream, divider, Lead, line, sectionPad, SectionTitle, wrap } from "./shared";

const roles = [
  {
    title: "Buyer / executive sponsor",
    text: "Confirms business scope and a named, accountable identity owner.",
    note: "No automatic grant to event or venue records.",
  },
  {
    title: "Customer IdP administrator",
    text: "Owns provider-side configuration and credential governance.",
    note: "No right to bypass local application authorization.",
  },
  {
    title: "Organization administrator",
    text: "Approves in-org memberships and roles within delegated limits.",
    note: "No cross-tenant assignment or safety override.",
  },
  {
    title: "Security reviewer",
    text: "Approves attribute release, exception controls and the threat model.",
    note: "No blanket admin of other participating organizations.",
  },
];

export function ScopingRoles() {
  return (
    <section className={`bg-white ${divider} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[770px]">
          <SectionTitle className="max-w-[680px]">Scoping participation has named, limited roles.</SectionTitle>
          <Lead className="mt-4">
            Every task in a scoped assessment has an accountable owner and an explicit exclusion — not just a login.
          </Lead>
        </Reveal>

        <RevealGroup className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {roles.map((r) => (
            <RevealItem
              key={r.title}
              className={`flex h-full flex-col rounded-2xl border ${line} ${cream} px-6 py-7 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_18px_40px_-24px_rgba(29,20,51,0.35)]`}
            >
              <h3 className="font-heading text-[16px] font-semibold text-ink">{r.title}</h3>
              <p className="mt-3 flex-1 text-[14px] leading-[1.6] text-ink-muted">{r.text}</p>
              <p className={`mt-4 border-t ${line} pt-4 text-[12px] italic leading-[1.55] text-ink/45`}>{r.note}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
