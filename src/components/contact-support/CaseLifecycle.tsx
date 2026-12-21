import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { cream, Lead, line, sectionPad, SectionTitle, wrap } from "./shared";

const steps = [
  { title: "Draft", text: "Issue type, subject and concise description — no secret fields accepted." },
  { title: "Submit with idempotency", text: "Prevents duplicate cases from retries or timeouts." },
  { title: "Receipt", text: "A server case ID and timestamp — receipt, not review or resolution." },
  { title: "Triage", text: "A scoped, authorized human reviews and assigns ownership." },
  { title: "Response and closure", text: "Agent resolution is distinct from requester confirmation of closure." },
  { title: "Audit trail", text: "Actor, organization and timeline retained under object-level access control." },
];

export function CaseLifecycle() {
  return (
    <section className={`bg-white ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[760px]">
          <SectionTitle>A case lifecycle, proposed — future only.</SectionTitle>
          <Lead className="mt-3.5">
            No public case form exists until a deployed, authorized and tested backend proves it. The sequence below is a
            design proposal, not an available feature.
          </Lead>
        </Reveal>

        <RevealGroup className={`mt-8 overflow-hidden rounded-2xl border ${line} ${cream}`}>
          {steps.map((s, i) => (
            <RevealItem
              key={s.title}
              className={`group flex gap-4 px-6 py-[18px] transition-colors duration-300 hover:bg-white ${
                i > 0 ? "border-t border-[#ECE8E0]" : ""
              }`}
            >
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#24163A] text-[12px] font-bold text-[#FDCF24] transition-transform duration-300 group-hover:scale-110">
                {i + 1}
              </span>
              <div>
                <h3 className="font-heading text-[14.5px] font-bold text-[#24163A]">{s.title}</h3>
                <p className="mt-0.5 text-[13.5px] leading-[1.5] text-ink-muted">{s.text}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
