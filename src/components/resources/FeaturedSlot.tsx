import { Reveal } from "@/components/ui/Reveal";
import { altBg, cream, Lead, Photo, sectionPad, SectionTitle, StatusPill, wrap } from "./shared";

export function FeaturedSlot() {
  return (
    <section className={`${altBg} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[760px]">
          <SectionTitle>One featured slot, atomically verified.</SectionTitle>
          <Lead className="mt-3.5">
            The design reserves a single editorially maintained feature position — never a promotional carousel. It
            renders only while its resource stays published, rights-valid and review-current; it hides the instant any
            of those conditions fails.
          </Lead>
        </Reveal>

        <Reveal
          delay={0.1}
          className={`mt-8 grid overflow-hidden rounded-2xl border border-dashed border-[#CFCABE] ${cream} lg:grid-cols-[1fr_566px]`}
        >
          <div className="p-7 lg:p-8">
            <StatusPill className="px-3 py-1.5">Featured slot — no eligible resource today</StatusPill>
            <p className="mt-4 max-w-[620px] text-[15px] leading-[1.65] text-[#24163A]/85">
              No resource currently meets the publication, rights and freshness tests required to fill this position.
              An empty slot is the deliberate default — the alternative, a broken or stale feature, is never shown.
            </p>
            <p className="mt-4 max-w-[600px] text-[13px] leading-[1.6] text-[#9C96A8]">
              Once approved, the slot will display one descriptive title, summary and link — re-checked on every render
              and replaced with no slot at all the moment it is withdrawn.
            </p>
          </div>

          <Photo
            src="/images/resources/featured-baseball-pitcher-delivery.webp"
            alt="A baseball pitcher in a pinstriped Japan uniform mid-delivery on the mound"
            sizes="(min-width: 1024px) 566px, 95vw"
            imgClassName="object-[50%_40%]"
            className="min-h-[237px] w-full rounded-none"
          />
        </Reveal>
      </div>
    </section>
  );
}
