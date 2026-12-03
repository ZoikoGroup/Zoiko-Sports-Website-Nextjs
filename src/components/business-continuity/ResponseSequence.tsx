import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { divider, Lead, line, sectionPad, SectionTitle, wrap } from "./shared";

const steps = [
  {
    title: "Observed",
    text: "An interruption is recorded with a timestamp — observation is not yet a decision.",
  },
  {
    title: "Triaged",
    text: "Impact and the affected workflow are assessed before any communication goes out.",
  },
  {
    title: "Communicated",
    text: "Affected organizations are notified; delivery and acknowledgment are tracked separately.",
  },
  {
    title: "Technical response",
    text: "Engineering addresses the technical cause — this step alone never clears venue or competition decisions.",
  },
  {
    title: "Recorded & verified",
    text: "Resolution is confirmed and logged; the record stays distinct from any human operating decision.",
  },
];

export function ResponseSequence() {
  return (
    <section className={`border-b ${line} bg-white ${divider} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[760px]">
          <SectionTitle>A proposed response sequence — not a live incident SLA.</SectionTitle>
          <Lead className="mt-3.5">
            Observation, technical restoration and a human operating decision are tracked as separate facts. Technically
            restored never implies customer or venue impact is resolved.
          </Lead>
        </Reveal>

        <RevealGroup className="mt-8 grid gap-1 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((s) => (
            <RevealItem
              key={s.title}
              className={`h-full border ${line} border-t-[2.4px] border-t-[#FDCF24] bg-[#F6F5F0] px-5 py-6 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_18px_40px_-24px_rgba(29,20,51,0.35)]`}
            >
              <h3 className="font-heading text-[15px] font-extrabold text-[#24163A]">{s.title}</h3>
              <p className="mt-2 text-[13px] leading-[1.5] text-ink-muted">{s.text}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
