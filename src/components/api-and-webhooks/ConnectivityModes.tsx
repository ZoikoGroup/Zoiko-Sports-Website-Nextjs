import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { altBg, cream, divider, Lead, line, sectionPad, SectionTitle, wrap } from "./shared";

const modes = [
  {
    tag: "Available by default",
    title: "No integration",
    text: "Zoiko Sports is used without any automated data exchange with outside systems.",
  },
  {
    tag: "Available by default",
    title: "Documented manual exchange",
    text: "Records are shared by people, on an agreed cadence, with no automated transport.",
  },
  {
    tag: "Evidence-gated",
    title: "C7-approved scoped service",
    text: "A bounded, professionally delivered exchange for a specific pilot, reviewed before every use.",
  },
  {
    tag: "Unverified · Not released",
    title: "C7-verified product API",
    text: "A tested, documented, authenticated interface with published scope.",
  },
];

export function ConnectivityModes() {
  return (
    <section className={`${altBg} ${divider} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[740px]">
          <SectionTitle>Four connectivity modes, never pre-selected.</SectionTitle>
          <Lead className="mt-4">
            A scoping conversation starts by identifying which of these applies — no toggle on this page claims
            current availability.
          </Lead>
        </Reveal>

        <RevealGroup className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {modes.map((m) => (
            <RevealItem
              key={m.title}
              className={`flex h-full flex-col items-start rounded-2xl border ${line} ${cream} px-6 py-6 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_18px_40px_-24px_rgba(29,20,51,0.35)]`}
            >
              <span className="rounded-full bg-[#ECEAE3] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-ink/50">
                {m.tag}
              </span>
              <h3 className="mt-3 font-heading text-[16px] font-semibold text-ink">{m.title}</h3>
              <p className="mt-2.5 text-[13.5px] leading-[1.6] text-ink-muted">{m.text}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
