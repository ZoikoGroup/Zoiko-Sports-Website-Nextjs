import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { altBg, cream, divider, Label, Lead, line, sectionPad, SectionTitle, wrap } from "./shared";

const roles = [
  { label: "Originator", text: "The organization that creates the record — not automatically its sole owner." },
  { label: "Steward", text: "The organization responsible for a shared record's accuracy, named in written scope." },
  { label: "Decision authority", text: "The authorized human who may change or approve the record — never a role alone." },
  {
    label: "Unresolved state",
    text: 'Shown plainly as "Requires written scope" — never assigned by default.',
    muted: true,
  },
];

export function SharedRecords() {
  return (
    <section className={`${altBg} ${divider} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[780px]">
          <SectionTitle className="max-w-[700px]">Shared records keep a named steward, or stay unresolved.</SectionTitle>
          <Lead className="mt-4">
            A record contributed by more than one organization — a league, a venue and a club, for example — never
            defaults to a single assumed owner. Responsibility is intended to be set out in writing, per agreement.
          </Lead>
        </Reveal>

        <RevealGroup className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {roles.map((r) => (
            <RevealItem
              key={r.label}
              className={`h-full rounded-xl border ${line} ${r.muted ? cream : "bg-white"} px-6 py-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-24px_rgba(29,20,51,0.35)]`}
            >
              <Label className="text-[10.5px]">{r.label}</Label>
              <p className="mt-3 text-[13.5px] leading-[1.6] text-ink-muted">{r.text}</p>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal delay={0.2} className={`mt-6 rounded-xl border ${line} bg-white px-6 py-6 sm:px-7`}>
          <Label className="text-[10.5px]">Fictional illustration — not a live record</Label>
          <p className="mt-3 text-[14px] leading-[1.75] text-ink-muted">
            A fictional &quot;Riverside Invitational&quot; at a fictional &quot;Northfield Arena&quot; helps show the
            distinction: a venue steward records a ramp inspection, an organizer records a steward count, and an
            event-day exception is logged. Only the authorized Competition Director may change the competition start
            time — the record of that change documents the decision; it does not grant anyone the authority to make it.
            No real organization, participant or venue is described here.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
