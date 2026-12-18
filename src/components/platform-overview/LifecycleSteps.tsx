import { Reveal } from "@/components/ui/Reveal";
import { altBg, Label, Lead, sectionPad, SectionTitle, wrap } from "./shared";

const steps = [
  {
    title: "Plan the event",
    responsible: "Competition organizer",
    information: "Fixture, venue slot and participating organizations.",
    note: "Starts from approved event details.",
  },
  {
    title: "Assign checks",
    responsible: "Organizer and venue",
    information: "Readiness checks with named owners and due points.",
    note: "Owners are named, not implied.",
  },
  {
    title: "Coordinate changes",
    responsible: "Affected organizations",
    information: "Exceptions raised and acknowledged as they arise.",
    note: "Acknowledging is not approving.",
  },
  {
    title: "Record decisions",
    responsible: "Deciding organization",
    information: "The decision, its context and who made it.",
    note: "Authority stays with the organization.",
  },
  {
    title: "Review the event",
    responsible: "All participants",
    information: "What happened, what changed and what to repeat.",
    note: "Review uses the recorded event only.",
  },
];

export function LifecycleSteps() {
  return (
    <section className={`${altBg} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[780px]">
          <SectionTitle>From planning to review, in five steps.</SectionTitle>
          <Lead className="mt-5">
            A descriptive model of the event lifecycle — a static sequence, not a live dashboard or progress tracker.
          </Lead>
        </Reveal>

        <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((s, i) => (
            <li key={s.title}>
              <Reveal
                delay={i * 0.08}
                className="flex h-full flex-col rounded-[14px] border border-[#24163A]/70 border-t-[4px] border-t-[#24163A] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_36px_-22px_rgba(36,22,58,0.45)]"
              >
                <Label className="text-[11.5px]">Step {i + 1}</Label>
                <h3 className="mt-3 font-heading text-[18px] font-bold text-[#24163A]">{s.title}</h3>

                <Label className="mt-4 text-[11px]">Responsible</Label>
                <p className="mt-1 font-heading text-[14.5px] font-bold text-[#24163A]">{s.responsible}</p>

                <Label className="mt-4 text-[11px]">Information</Label>
                <p className="mt-1 text-[15px] leading-[1.5] text-[#24163A]">{s.information}</p>

                <div className="min-h-4 flex-1" />
                <p className="border-t border-[#E7E3DA] pt-4 text-[13px] leading-[1.55] text-[#4A4458]">{s.note}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
