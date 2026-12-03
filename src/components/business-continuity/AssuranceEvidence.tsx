import { Reveal } from "@/components/ui/Reveal";
import { altBg, Lead, Photo, sectionPad, SectionTitle, StatusPill, wrap } from "./shared";

export function AssuranceEvidence() {
  return (
    <section className={`${altBg} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[760px]">
          <SectionTitle>Assurance evidence, on request.</SectionTitle>
          <Lead className="mt-3.5">
            Any resilience approach, technical-recovery practice or third-party dependency detail would be published only
            once Operations, Security and Legal approve named, dated evidence — and only to the scope and audience that
            evidence supports.
          </Lead>
        </Reveal>

        <Reveal
          delay={0.1}
          className="mt-9 grid overflow-hidden rounded-2xl border border-dashed border-[#CDC7BA] bg-[#F6F5F0] lg:grid-cols-[1fr_518px]"
        >
          <div className="p-8">
            <StatusPill className="px-[11px] py-[5px] text-[11px]">
              EVIDENCE REGISTER WITHHELD — 0 PUBLISHED
            </StatusPill>
            <p className="mt-4 max-w-[680px] text-[15px] leading-[1.6] text-[#4A4458]">
              No approved resilience test result, backup practice, dependency disclosure or recovery certification is
              currently published. An empty register here is a deliberate default, not a claim that no continuity work
              exists — a claim is withdrawn, not left stale, once its owner can no longer stand behind it.
            </p>
            <p className="mt-4 max-w-[680px] text-[13.5px] leading-[1.6] text-[#9C96A8]">
              When approved, each entry will name its scope, audience, evidence source, review date and the role
              authorized to discuss it — including an explicit distinction between a public summary and confidential
              due-diligence material. No document upload or credential intake is ever offered here.
            </p>
          </div>

          <div className="min-h-[260px] bg-white">
            <Photo
              src="/images/business-continuity/evidence-football-volley.webp"
              alt="A footballer in a light blue training kit volleying a football mid-air on a pitch"
              sizes="(min-width: 1024px) 518px, 95vw"
              imgClassName="object-[50%_32%]"
              className="h-full min-h-[260px] w-full rounded-none"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
