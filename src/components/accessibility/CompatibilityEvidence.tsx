import { Reveal } from "@/components/ui/Reveal";
import { altBg, cream, divider, Lead, line, sectionPad, SectionTitle, StatusPill, wrap } from "./shared";

export function CompatibilityEvidence() {
  return (
    <section className={`${altBg} ${divider} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[780px]">
          <SectionTitle>Compatibility evidence.</SectionTitle>
          <Lead className="mt-4 text-[14.5px]">
            Browser, operating system, assistive-technology version, test date and tested flow will be listed here only
            once each row has a traceable evidence reference. No &quot;works with everything&quot; line is ever
            published.
          </Lead>
        </Reveal>

        <Reveal
          delay={0.1}
          className={`mt-7 flex items-center justify-between gap-6 rounded-xl border ${line} ${cream} px-6 py-4`}
        >
          <p className="text-[13.5px] text-ink-muted">No compatibility rows are currently published.</p>
          <StatusPill>Evidence pending</StatusPill>
        </Reveal>
      </div>
    </section>
  );
}
