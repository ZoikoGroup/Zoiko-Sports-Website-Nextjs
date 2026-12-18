import { Reveal } from "@/components/ui/Reveal";
import { cream, Label, Lead, sectionPad, SectionTitle, stepsId, wrap } from "./shared";

const steps = [
  { title: "Create common event context", text: "One shared record of the fixture, time, venue and organizations involved." },
  { title: "Identify owners", text: "Each responsibility is tied to a named organization." },
  { title: "Map dependencies", text: "Preparation work is linked to the event time and to other work." },
  { title: "Review changes", text: "When something moves, affected owners revisit what it touches." },
  { title: "Confirm next steps", text: "Teams record what happens next and who is responsible." },
];

export function ConnectedSteps() {
  return (
    <section id={stepsId} className={`scroll-mt-24 ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[790px]">
          <SectionTitle>One event, five connected steps.</SectionTitle>
          <Lead className="mt-5">
            A single event runs through every stage, not five unrelated modules. This is an illustrative narrative, not a
            live feature.
          </Lead>
        </Reveal>

        <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((s, i) => (
            <li key={s.title}>
              <Reveal
                delay={i * 0.08}
                className={`h-full rounded-[14px] border border-[#24163A]/70 border-t-[4px] border-t-[#24163A] ${cream} p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_36px_-22px_rgba(36,22,58,0.45)]`}
              >
                <Label className="text-[11.5px]">Step {i + 1}</Label>
                <h3 className="mt-3 font-heading text-[17.5px] font-bold leading-[1.3] text-[#24163A]">{s.title}</h3>
                <p className="mt-3 text-[14.5px] leading-[1.6] text-[#4A4458]">{s.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
