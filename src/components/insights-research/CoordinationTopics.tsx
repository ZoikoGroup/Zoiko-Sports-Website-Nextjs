import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { cream, Lead, line, sectionPad, SectionTitle, wrap } from "./shared";

const topics = ["Schedule", "Readiness", "Handoffs", "Exceptions", "Governance"];

export function CoordinationTopics() {
  return (
    <section className={`border-y ${line} bg-white ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[760px]">
          <SectionTitle>Orient by coordination question, before content type.</SectionTitle>
          <Lead className="mt-3.5">
            Schedule, readiness, handoffs, exceptions and governance recur across every audience. A topic appears only
            once approved, scoped inventory actually answers it.
          </Lead>
        </Reveal>

        <RevealGroup className="mt-7 flex flex-wrap gap-2.5">
          {topics.map((t) => (
            <RevealItem
              key={t}
              className={`rounded-full border ${line} ${cream} px-[18px] py-2.5 font-heading text-[14px] font-semibold text-[#24163A]/85`}
            >
              {t}
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
