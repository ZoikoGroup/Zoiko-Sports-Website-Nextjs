import { Reveal } from "@/components/ui/Reveal";
import { cream, Lead, line, sectionPad, SectionTitle, StatusPill, wrap } from "./shared";

export function LeadershipRoster() {
  return (
    <section className={`bg-white ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[720px]">
          <SectionTitle>Leadership roster</SectionTitle>
          <Lead className="mt-4 text-[15px]">
            Profiles appear here only after identity, title, publicity consent and Legal review pass for each named
            person — never as sample or placeholder entries.
          </Lead>
        </Reveal>

        <Reveal delay={0.1} className={`mt-8 rounded-xl border ${line} ${cream} px-6 py-7 sm:px-8`}>
          <StatusPill>No verified profiles published</StatusPill>
          <p className="mt-4 max-w-[640px] text-[14px] leading-[1.7] text-[#4A4458]">
            No named leadership profiles currently meet the publication checklist: confirmed identity, title and entity,
            publicity consent, and dated Corporate and Legal approval. This is not a statement that Zoiko Sports has no
            leadership — it means no profile has yet cleared verification for public display.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
