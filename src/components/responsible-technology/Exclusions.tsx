import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { cream, divider, Label, Lead, line, sectionPad, SectionTitle, wrap } from "./shared";

const exclusions = [
  {
    label: "Safety & emergency response",
    text: "No automated system declares an emergency resolved or directs an evacuation; authorized safety personnel retain that call.",
  },
  {
    label: "Medical & safeguarding",
    text: "No automated output assesses medical fitness or safeguarding risk; a qualified, authorized person makes that judgment.",
  },
  {
    label: "Officiating & competition sanctions",
    text: "No automated system issues a sanction, ruling or competition penalty; officiating authority stays with named officials.",
  },
  {
    label: "Venue-opening certification",
    text: "No automated system certifies a venue safe to open; the authorized venue operator confirms readiness.",
  },
];

export function Exclusions() {
  return (
    <section className={`bg-white ${divider} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[780px]">
          <SectionTitle className="max-w-[760px]">
            Some decisions stay with people, by design — not by exception.
          </SectionTitle>
          <Lead className="mt-4">
            These exclusions are permanent design boundaries, not a temporary limitation that disappears once a feature
            ships. No release stage lifts them.
          </Lead>
        </Reveal>

        <RevealGroup className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {exclusions.map((e) => (
            <RevealItem
              key={e.label}
              className={`h-full rounded-xl border ${line} ${cream} px-6 py-7 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_18px_40px_-24px_rgba(29,20,51,0.35)]`}
            >
              <Label className="text-[10.5px] leading-[1.5]">{e.label}</Label>
              <p className="mt-3 text-[13.5px] leading-[1.6] text-ink-muted">{e.text}</p>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal delay={0.2} className={`mt-8 rounded-xl border ${line} bg-white px-6 py-6 sm:px-7`}>
          <Label className="text-[10.5px]">Fictional illustration — not a live capability</Label>
          <p className="mt-3 text-[14px] leading-[1.75] text-ink-muted">
            A fictional scheduling assistant flags a possible weather-related start-time conflict for a fictional
            &quot;Northfield Invitational.&quot; The suggestion is logged with its source and confidence; it is not
            itself a decision. Only the authorized Competition Director may review the flag and decide whether to delay
            the start — the system records that a flag was raised and what the Director decided, nothing more. No real
            event, model or organization is described here.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
