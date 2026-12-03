import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { altBg, Lead, line, sectionPad, SectionTitle, StatusPill, wrap } from "./shared";

const categories = [
  {
    title: "Connectivity interruptions",
    text: "Network loss at a venue, with a written manual-operation procedure agreed per pilot.",
  },
  {
    title: "Access & credentialing issues",
    text: "Authentication or role-access problems blocking an authorized person mid-event.",
  },
  {
    title: "Service dependency issues",
    text: "A third-party or internal dependency affecting part of the operating workflow.",
  },
  {
    title: "Records & notification gaps",
    text: "A delivered notice that has not yet been humanly acknowledged.",
  },
  {
    title: "Operational handover gaps",
    text: "Incomplete handoff between shifts, roles or organizations during an event.",
  },
];

export function InterruptionCategories() {
  return (
    <section className={`${altBg} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[780px]">
          <SectionTitle>Interruptions to plan for.</SectionTitle>
          <Lead className="mt-3.5">
            These are illustrative categories to plan around, not a guaranteed mitigation or a list of incidents that have
            occurred. Any pilot-specific procedure is agreed in writing before an event.
          </Lead>
        </Reveal>

        <RevealGroup className="mt-8 grid gap-1 sm:grid-cols-2 lg:grid-cols-5">
          {categories.map((c) => (
            <RevealItem
              key={c.title}
              className={`flex h-full flex-col justify-between border ${line} border-t-[2.4px] border-t-[#FDCF24] bg-white px-5 py-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-24px_rgba(29,20,51,0.35)]`}
            >
              <div>
                <h3 className="font-heading text-[15px] font-extrabold text-[#24163A]">{c.title}</h3>
                <p className="mt-2 text-[13px] leading-[1.5] text-ink-muted">{c.text}</p>
              </div>
              <div className="mt-5">
                <StatusPill className="bg-[#F6F5F0] text-left leading-[1.35]">
                  ILLUSTRATIVE — NOT GUARANTEED
                </StatusPill>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
