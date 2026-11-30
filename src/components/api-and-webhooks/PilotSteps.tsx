import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { cream, divider, Label, Lead, line, sectionPad, SectionTitle, wrap } from "./shared";

const steps = [
  { title: "Qualify", text: "Confirm the organizations, event scope and candidate records described in scoping." },
  { title: "Scope", text: "Define exact event types, fields, authority boundaries and failure handling in writing." },
  { title: "Configure", text: "Build and test the exchange in an isolated sandbox — never live by default." },
  { title: "Operate", text: "Only an agreed, bounded pilot runs, with signed evidence and named owners." },
  { title: "Evaluate", text: "Review delivery, acknowledgment and security evidence against the written scope." },
];

const states = ["Draft", "Pending approval", "Active", "Paused", "Exhausted", "Revoked"];

export function PilotSteps() {
  return (
    <section className={`bg-white ${divider} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[770px]">
          <SectionTitle>Qualify → scope → configure → operate → evaluate.</SectionTitle>
          <Lead className="mt-4">
            Five steps lead to a signed, bounded pilot — never a self-service connection. A successful API call cannot
            approve a schedule change, open a venue or replace a domain approver.
          </Lead>
        </Reveal>

        <RevealGroup className={`mt-9 overflow-hidden rounded-xl border ${line} ${cream}`}>
          {steps.map((s, i) => (
            <RevealItem
              key={s.title}
              className={`group flex gap-4 px-6 py-5 transition-colors duration-300 hover:bg-white ${
                i > 0 ? `border-t ${line}` : ""
              }`}
            >
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#24163A] text-[11px] font-bold text-brand-yellow transition-transform duration-300 group-hover:scale-110">
                {i + 1}
              </span>
              <div>
                <h3 className="font-heading text-[14.5px] font-semibold text-ink">{s.title}</h3>
                <p className="mt-0.5 text-[13.5px] leading-[1.55] text-ink-muted">{s.text}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal delay={0.1} className="mt-8">
          <Label>Proposed subscription / delivery states</Label>
          <ul className="mt-4 flex flex-wrap gap-2.5">
            {states.map((l) => (
              <li
                key={l}
                className={`rounded-full border ${line} px-4 py-2 text-[13px] font-medium text-ink/80 transition-colors duration-300 hover:border-ink hover:text-ink`}
              >
                {l}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
