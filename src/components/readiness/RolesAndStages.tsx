import { Reveal } from "@/components/ui/Reveal";
import { altBg, Label, Lead, line, sectionPad, SectionTitle, workflowId, wrap } from "./shared";

const stages = [
  { title: "Assign", text: "A check is given a named owner and a due time, tied to the fixture.", who: "Organizer or venue" },
  { title: "Perform", text: "The owner does the work and reports its state.", who: "Check owner" },
  {
    title: "Supply evidence",
    text: "Supporting evidence is attached so reviewers do not rely on a report alone.",
    who: "Check owner",
  },
  { title: "Review", text: "A distinct reviewer examines the evidence and records the result.", who: "Reviewer" },
];

export function RolesAndStages() {
  return (
    <section id={workflowId} className={`scroll-mt-24 border-y ${line} ${altBg} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[790px]">
          <SectionTitle>Owner, checker and event authority are different roles.</SectionTitle>
          <Lead className="mt-5">
            Before a sporting event, different groups own different pieces of preparation. A competition organizer may
            hold fixture requirements while a venue team manages site access, staffing and local procedures. The
            readiness model is designed to make those responsibilities, evidence requests and unresolved dependencies
            easier to coordinate without transferring anyone’s legal or operational authority.
          </Lead>
          <p className="mt-5 text-[14px] font-semibold leading-[1.6] text-[#4A4458]">
            Access and responsibilities are designed around participating organizations. Actual rules are agreed for each
            scoped deployment.
          </p>
        </Reveal>

        <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-3">
          {stages.map((s, i) => (
            <li key={s.title}>
              <Reveal
                delay={i * 0.08}
                className="flex h-full flex-col rounded-[14px] border border-[#24163A]/70 border-t-[4px] border-t-[#24163A] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_36px_-22px_rgba(36,22,58,0.45)]"
              >
                <Label className="text-[11.5px]">Stage {i + 1}</Label>
                <h3 className="mt-3 font-heading text-[18px] font-bold text-[#24163A]">{s.title}</h3>
                <p className="mt-3 text-[14.5px] leading-[1.6] text-[#4A4458]">{s.text}</p>
                <div className="min-h-4 flex-1" />
                <p className="border-t border-[#E7E3DA] pt-4 text-[12.5px] font-semibold text-[#4A4458]">Who: {s.who}</p>
              </Reveal>
            </li>
          ))}
        </ol>

        <Reveal
          delay={0.1}
          className={`mt-8 rounded-[12px] border ${line} border-l-[4px] border-l-[#FDCF24] bg-white px-6 py-5`}
        >
          <p className="font-heading text-[15px] font-bold text-[#24163A]">Four stages, and a fifth that stays separate.</p>
          <p className="mt-2 text-[14px] leading-[1.6] text-[#4A4458]">
            Event authorities remain responsible for operational approvals and safety decisions. A reviewed check is not
            an approval.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
