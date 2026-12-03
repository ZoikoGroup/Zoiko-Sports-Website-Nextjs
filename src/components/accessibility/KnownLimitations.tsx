import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { altBg, cream, divider, Lead, sectionPad, SectionTitle, StatusPill, wrap } from "./shared";

export function KnownLimitations() {
  return (
    <section className={`${altBg} ${divider} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[780px]">
          <SectionTitle className="max-w-[760px]">Known limitations, alternatives and document coverage.</SectionTitle>
          <Lead className="mt-4">
            A limitation would appear here only once it is confirmed, scoped to an affected surface and paired with an
            alternative and a review owner. Nothing is currently approved for publication.
          </Lead>
        </Reveal>

        {/* Dashed, empty-state panel with the photo filling its right side, as in the design */}
        <Reveal
          delay={0.1}
          className={`mt-9 grid overflow-hidden rounded-xl border border-dashed border-[#D9D5C8] ${cream} lg:grid-cols-[1fr_476px]`}
        >
          <div className="px-6 py-8 sm:px-8">
            <StatusPill>Known-issue list withheld — 0 published</StatusPill>
            <p className="mt-4 max-w-[620px] text-[15px] leading-[1.6] text-ink">
              No verified limitation, accessible alternative or document/media accessibility state is currently approved
              for publication. An empty list here is a deliberate default, not a claim that the site has no barriers — a
              limitation is withdrawn, not left stale, once its owner can no longer stand behind it.
            </p>
            <p className="mt-4 max-w-[620px] text-[13px] leading-[1.65] text-ink/40">
              When approved, each entry will name the affected surface, a tested alternative or workaround, the review
              owner and the last-checked date — including explicit treatment for PDFs, video captions and other
              downloadable formats.
            </p>
          </div>

          <div className="group/photo relative min-h-[240px] overflow-hidden">
            <Image
              src="/images/accessibility/limitations-basketball-guard.webp"
              alt="A basketball player in a red Davidson jersey looking up the court during a game"
              fill
              sizes="(min-width: 1024px) 476px, 95vw"
              className="object-cover transition-transform duration-[1200ms] ease-out group-hover/photo:scale-105"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
