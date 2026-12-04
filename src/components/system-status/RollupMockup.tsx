import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { cream, divider, Label, Lead, line, sectionPad, SectionTitle, StatusPill, wrap } from "./shared";

const components = [
  { name: "Platform Core (proposed)", note: "No verified observation source exists yet." },
  { name: "Scheduling & Calendars (proposed)", note: "Monitoring and rollup logic not yet built." },
  { name: "Notifications (proposed)", note: "No released component to observe." },
  { name: "Integrations gateway (proposed)", note: "Cross-link requires both sides independently live." },
];

export function RollupMockup() {
  return (
    <section className={`border-b ${line} bg-white ${divider} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[740px]">
          <StatusPill>ILLUSTRATIVE LAYOUT · SYNTHETIC SPECIMEN · NOT A LIVE FEED</StatusPill>
          <SectionTitle className="mt-2.5">A mock-up of the rollup, not a dashboard.</SectionTitle>
          <Lead className="mt-3.5">
            No monitor feeds this preview. It shows how the page would default to Unknown rather than a green
            &ldquo;all systems operational&rdquo; badge when evidence is missing.
          </Lead>
        </Reveal>

        <Reveal delay={0.1} className={`mt-9 overflow-hidden rounded-2xl border ${line} ${cream}`}>
          <div className={`flex flex-wrap items-center justify-between gap-4 border-b ${line} bg-white px-6 py-[22px]`}>
            <p className="flex items-center gap-3 font-heading text-[17px] font-extrabold text-[#24163A]">
              <span className="inline-block h-3 w-3 shrink-0 rounded-full bg-[#9C96A8]" aria-hidden />
              Overall status: Unknown — insufficient verified observation
            </p>
            <p className="text-[12px] font-bold text-ink-muted">Last observed: not yet instrumented · Scope: n/a</p>
          </div>

          <RevealGroup className="grid gap-px bg-[#DEDAD0] sm:grid-cols-2 lg:grid-cols-4">
            {components.map((c) => (
              <RevealItem key={c.name} className="bg-white p-[22px]">
                <h3 className="flex items-center gap-2 font-heading text-[14.5px] font-bold text-[#24163A]">
                  <span className="inline-block h-[9px] w-[9px] shrink-0 rounded-full bg-[#9C96A8]" aria-hidden />
                  {c.name}
                </h3>
                <p className="mt-1.5 text-[12.5px] font-bold uppercase tracking-[0.024em] text-[#9C96A8]">UNKNOWN</p>
                <p className="mt-1.5 text-[13px] leading-[1.5] text-ink-muted">{c.note}</p>
              </RevealItem>
            ))}
          </RevealGroup>

          <div className={`${cream} px-6 py-[22px]`}>
            <Label>Current incidents</Label>
            <p className="mt-2 text-[13.5px] leading-[1.55] text-[#4A4458]">
              No approved incidents appear in this illustrative range. An empty list is not proof of uptime — it means
              no observation has been published.
            </p>
          </div>
        </Reveal>

        <p className="mt-5 text-[13.5px] leading-[1.6] text-[#9C96A8]">
          Every value above is a design placeholder. A real release would trace each field to a named observation
          source, timestamp and reviewer.
        </p>
      </div>
    </section>
  );
}
