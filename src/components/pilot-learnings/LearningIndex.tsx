import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { cream, Lead, line, pilotHref, sectionPad, SectionTitle, StatusPill, wrap } from "./shared";

const audienceFacets = ["League / Organizer", "Club & Team", "Venue Operator"];
const topicFacets = ["Scheduling & readiness", "Approvals & exceptions", "Handoffs & review"];

/** Facet chip — inactive until a published learning attests the category. */
function Chip({ children }: { children: string }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border ${line} ${cream} px-3.5 py-1.5 text-[13px] font-medium text-[#24163A]/85`}
    >
      {children}
    </span>
  );
}

function FacetLabel({ children }: { children: string }) {
  return <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#9C96A8]">{children}</span>;
}

export function LearningIndex() {
  return (
    <section className={`border-b ${line} bg-white ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[780px]">
          <SectionTitle>Learning index</SectionTitle>
          <Lead className="mt-3.5">
            Facets activate only across audiences and topics an actually published learning attests. Counts, sort order
            and cards are server-derived — nothing here is inferred or filled with a placeholder.
          </Lead>
        </Reveal>

        <Reveal delay={0.1} className="mt-8 space-y-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <FacetLabel>Audience</FacetLabel>
            {audienceFacets.map((f) => (
              <Chip key={f}>{f}</Chip>
            ))}
            <span className={`mx-1 hidden h-8 border-l ${line} sm:block`} aria-hidden />
            <FacetLabel>Topic</FacetLabel>
            {topicFacets.map((f) => (
              <Chip key={f}>{f}</Chip>
            ))}
            <span className={`mx-1 hidden h-8 border-l ${line} sm:block`} aria-hidden />
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <FacetLabel>Market</FacetLabel>
            <Chip>Only markets with a published learning</Chip>
            <span className={`mx-1 h-8 border-l ${line}`} aria-hidden />
            <span className="text-[12.5px] font-semibold text-[#9C96A8]">0 published learnings</span>
          </div>
        </Reveal>

        <Reveal
          delay={0.2}
          className={`mt-4 rounded-2xl border border-dashed border-[#D6D0C2] ${cream} px-8 py-8`}
        >
          <StatusPill className="px-[11px] py-[5px]">No approved pilot learnings today</StatusPill>
          <p className="mt-4 max-w-[620px] text-[15px] leading-[1.6] text-[#4A4458]">
            No pilot observation currently has a signed source, rights check and independent C10 evidence review. An
            empty, honest index is the deliberate default — no fictional specimen is published as evaluation evidence.
          </p>
          <p className="mt-4 max-w-[620px] text-[13px] leading-[1.6] text-[#9C96A8]">
            Looking for proof sooner? Visit{" "}
            <Link
              href="/resources/customer-stories"
              className="font-bold text-[#24163A] underline underline-offset-2 hover:text-brand-blue"
            >
              Customer Stories
            </Link>{" "}
            or discuss your situation directly via{" "}
            <Link href={pilotHref} className="font-bold text-[#24163A] underline underline-offset-2 hover:text-brand-blue">
              Scope a Pilot
            </Link>
            .
          </p>
        </Reveal>
      </div>
    </section>
  );
}
