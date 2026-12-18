import { Reveal } from "@/components/ui/Reveal";
import { cream, Lead, line, operatingModelId, sectionPad, SectionTitle, wrap } from "./shared";

const pillars = [
  {
    title: "Schedule",
    text: "Event context — fixtures, venue slots, kick-off windows and later changes — held once so every organization works from the same version of the plan.",
  },
  {
    title: "Readiness",
    text: "Readiness checks assigned to named organizations and roles ahead of the event, so open items and owners are visible before the day arrives.",
  },
  {
    title: "Exceptions",
    text: "Late changes and event-day issues raised against the same event, routed to the right people, with acknowledgment kept separate from approval.",
  },
  {
    title: "Decisions",
    text: "Decisions and their context recorded against the event, so the organization that decided, and why, can be reviewed afterward.",
  },
];

export function OperatingPillars() {
  return (
    <section id={operatingModelId} className={`scroll-mt-24 ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[760px]">
          <SectionTitle>Four operating pillars, one event spine.</SectionTitle>
          <Lead className="mt-5">
            Schedule, readiness, exceptions and decisions are designed to share the same event context, so each
            organization sees its own part of the same picture.
          </Lead>
          <p className="mt-4 text-[14px] font-semibold text-[#4A4458]">
            Designed to connect event context with readiness, exceptions and decisions.
          </p>
        </Reveal>

        <div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p, i) => (
            <Reveal
              key={p.title}
              delay={i * 0.08}
              className={`group h-full rounded-[16px] border ${line} ${cream} p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_36px_-22px_rgba(36,22,58,0.4)]`}
            >
              <span className="grid h-8 w-8 place-items-center rounded-full bg-[#24163A] text-[12px] font-bold text-[#FDCF24]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-5 font-heading text-[20px] font-bold text-[#24163A]">{p.title}</h3>
              <p className="mt-3 text-[15px] leading-[1.7] text-[#4A4458]">{p.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
