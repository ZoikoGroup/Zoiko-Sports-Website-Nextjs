import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { cream, divider, Lead, line, sectionPad, SectionTitle, wrap } from "./shared";

const roles = [
  {
    title: "Integration architect",
    text: "Proposes transport, schema and recovery requirements for review.",
    note: "No authority to activate a live credential or subscription.",
  },
  {
    title: "Receiver administrator",
    text: "Owns the receiving endpoint, verification and pause/quarantine control.",
    note: "Cannot read payloads for subscriptions outside their org/event.",
  },
  {
    title: "Security reviewer",
    text: "Approves callback validation, signing method and secret policy.",
    note: "Cannot approve business offer or privacy terms alone.",
  },
  {
    title: "Commercial / pilot owner",
    text: "Approves written scope, capacity and support terms.",
    note: "Cannot publish an untested API or support claim.",
  },
];

export function ScopingRoles() {
  return (
    <section className={`bg-white ${divider} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[770px]">
          <SectionTitle className="max-w-[680px]">Scoping participation has named, limited roles.</SectionTitle>
          <Lead className="mt-4">
            Every task in a scoped assessment has an accountable owner and an explicit exclusion — not a shared admin
            login.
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
