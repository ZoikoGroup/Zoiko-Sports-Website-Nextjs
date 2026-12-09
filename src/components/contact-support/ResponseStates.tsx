import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { altBg, Lead, line, sectionPad, SectionTitle, wrap } from "./shared";

const states = [
  { label: "Submitted", text: "Your browser sent the request. This alone proves nothing about delivery." },
  { label: "Received", text: "The backend persisted it. No human has necessarily seen it yet." },
  { label: "Reviewed", text: "A person looked at it. This is not the same as accepting or resolving it." },
  { label: "Accepted", text: "Triage confirmed scope and ownership for the case." },
  { label: "Resolved", text: "Only used once the requester has confirmed the outcome, not just the agent." },
];

export function ResponseStates() {
  return (
    <section className={`${altBg} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[760px]">
          <SectionTitle>What a response actually means.</SectionTitle>
          <Lead className="mt-3.5">
            Submitted, received, reviewed, accepted and resolved are different states. None is promised on a timeline,
            and none appears without real, verified backing.
          </Lead>
        </Reveal>

        <RevealGroup className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {states.map((s) => (
            <RevealItem
              key={s.label}
              className={`h-full rounded-[14px] border ${line} bg-white p-[22px] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-24px_rgba(29,20,51,0.35)]`}
            >
              <span className="inline-flex rounded-full bg-[#F1EFE8] px-3 py-1.5 font-heading text-[12.5px] font-bold text-[#24163A]">
                {s.label}
              </span>
              <p className="mt-3 text-[13.5px] leading-[1.6] text-ink-muted">{s.text}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
