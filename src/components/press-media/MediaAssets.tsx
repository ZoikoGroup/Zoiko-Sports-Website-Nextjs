import { Reveal } from "@/components/ui/Reveal";
import { cream, Lead, line, sectionPad, SectionTitle, StatusPill, wrap } from "./shared";

export function MediaAssets() {
  return (
    <section className={`bg-white ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[740px]">
          <SectionTitle>Media assets</SectionTitle>
          <Lead className="mt-4 text-[15px]">
            Only materials identified here as approved for public use may be downloaded, subject to the accompanying
            rights and attribution details. The entire shelf is absent whenever no asset currently has current,
            verified rights.
          </Lead>
        </Reveal>

        <Reveal delay={0.1} className={`mt-8 rounded-xl border ${line} ${cream} px-6 py-7 sm:px-8`}>
          <StatusPill>No approved media assets published</StatusPill>
          <p className="mt-4 max-w-[640px] text-[14px] leading-[1.7] text-[#4A4458]">
            No logo, photo or press-kit file currently meets the publication checklist: documented rights, current
            version, accessible rendition and attribution. This is not a statement that no brand assets exist — it
            means none have yet cleared verification for public download.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
