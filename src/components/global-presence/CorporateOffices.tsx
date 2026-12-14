import { Reveal } from "@/components/ui/Reveal";
import { cream, Label, line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

// NOTE: the lead says "Two verified office facts" but the design shows a single office card (headquarters) — built as shown.
export function CorporateOffices() {
  return (
    <section className={`border-b ${line} bg-white ${sectionPad}`}>
      <div className={wrap}>
        <Reveal>
          <SectionTitle className="!text-[clamp(1.5rem,2.4vw,1.75rem)]">Corporate offices</SectionTitle>
          <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#4A4458]">
            Two verified office facts, shown as a factual record rather than a map of global service coverage.
          </p>
        </Reveal>

        <div className="mt-7 grid gap-3 md:grid-cols-2">
          <Reveal delay={0.1} className={`rounded-[14px] border ${line} ${cream} px-7 py-6`}>
            <Label className="text-[10.5px]">Headquarters</Label>
            <h3 className="mt-2 font-heading text-[19px] font-bold text-[#24163A]">
              Sacramento, California, United States
            </h3>
            <p className="mt-3 max-w-[460px] text-[13.5px] leading-[1.6] text-[#4A4458]">
              Office type: Headquarters. A specific street address is withheld pending Corporate/Legal reconciliation of
              conflicting source records.
            </p>
            <p className="mt-4 text-[12px] text-[#9C96A8]">Last reviewed December 5, 2026</p>
          </Reveal>

          <Reveal delay={0.2} className="min-h-[200px]">
            <Photo
              src="/images/global-presence/offices-fencers-mid-air-lunge.webp"
              alt="Two fencers in white mid-bout, one leaping through the air as the other lunges low with a raised fist"
              sizes="(min-width: 768px) 50vw, 95vw"
              className="h-full min-h-[200px] w-full rounded-[10px]"
            />
          </Reveal>
        </div>

        <Reveal delay={0.25} className={`mt-4 rounded-[10px] border ${line} ${cream} px-6 py-4`}>
          <p className="text-[13px] leading-[1.6] text-[#4A4458]">
            City-level facts only. A specific street address, registered office or contracting entity is confirmed
            separately by Corporate and Legal before publication, and is not inferred from the city shown here.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
