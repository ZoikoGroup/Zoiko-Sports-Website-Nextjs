import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { cream, divider, Label, Lead, line, sectionPad, SectionTitle, wrap } from "./shared";

const components = [
  { name: "Scoped Integration Sandbox", note: "No verified observation source exists yet." },
  { name: "Webhook Delivery (proposed)", note: "Monitoring and rollup logic not yet built." },
  { name: "Authentication Service (proposed)", note: "No released component to observe." },
  { name: "Developer Documentation Sync", note: "Cross-link requires both sides independently live." },
];

/** Grey "unknown" dot — deliberately never green. */
const dot = "inline-block h-2.5 w-2.5 shrink-0 rounded-full bg-ink/35";

export function RollupMockup() {
  return (
    <section className={`bg-white ${divider} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[740px]">
          <span className="inline-block rounded-full bg-[#ECEAE3] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-ink/50">
            Illustrative layout · Synthetic specimen · Not a live status feed
          </span>
          <SectionTitle className="mt-3">A mock-up of the rollup, not a dashboard.</SectionTitle>
          <Lead className="mt-4">
            No monitor feeds this preview. It shows how the page would default to Unknown rather than a green
            &ldquo;all systems operational&rdquo; badge when evidence is missing.
          </Lead>
        </Reveal>

        <Reveal delay={0.1} className={`mt-9 overflow-hidden rounded-2xl border ${line} bg-white`}>
          <div className={`flex flex-wrap items-center justify-between gap-3 border-b ${line} px-6 py-5`}>
            <p className="flex items-center gap-3 font-heading text-[16.5px] font-semibold text-ink">
              <span className={dot} aria-hidden />
              Overall status: Unknown — insufficient verified observation
            </p>
            <p className="text-[12px] font-semibold text-ink/70">Last observed: not yet instrumented · Zone: n/a</p>
          </div>

          <RevealGroup className="grid gap-6 px-6 py-6 sm:grid-cols-2 lg:grid-cols-4">
            {components.map((c) => (
              <RevealItem key={c.name}>
                <h3 className="flex items-center gap-2 font-heading text-[14.5px] font-semibold text-ink">
                  <span className={`${dot} h-2 w-2`} aria-hidden />
                  {c.name}
                </h3>
                <p className="mt-1 text-[11.5px] font-semibold uppercase tracking-[0.1em] text-ink/45">Unknown</p>
                <p className="mt-2 text-[13px] leading-[1.55] text-ink-muted">{c.note}</p>
              </RevealItem>
            ))}
          </RevealGroup>

          <div className={`${cream} px-6 py-5`}>
            <Label>Current incidents</Label>
            <p className="mt-2 text-[14px] leading-[1.6] text-ink/80">
              No approved incidents appear in this illustrative range. An empty list is not proof of uptime — it means
              no observation has been published.
            </p>
          </div>
        </Reveal>

        <p className="mt-8 text-[13px] text-ink/45">
          Every value above is a design placeholder. A real release would trace each field to a named observation
          source, timestamp and reviewer.
        </p>
      </div>
    </section>
  );
}
