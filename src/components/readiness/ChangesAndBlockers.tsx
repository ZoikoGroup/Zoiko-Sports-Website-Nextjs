import { Reveal } from "@/components/ui/Reveal";
import { cream, Lead, line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

const dependencyLine = [
  "The fixture time changes.",
  "Entry gates and other dependent checks are reassessed by their owners.",
  "Each affected owner receives a new due time.",
];

export function ChangesAndBlockers() {
  return (
    <section className={sectionPad}>
      <div className={wrap}>
        <Reveal className="max-w-[780px]">
          <SectionTitle>When something changes or gets stuck.</SectionTitle>
          <Lead className="mt-5">
            Two short sequences show how a dependency or a blocker would be handled. They describe the intended model,
            not an automatic cascade or an alert service.
          </Lead>
        </Reveal>

        <div className="mt-9 grid gap-3 lg:grid-cols-2">
          <Reveal delay={0.08} className={`h-full rounded-[14px] border ${line} ${cream} p-7`}>
            <h3 className="font-heading text-[19px] font-bold text-[#24163A]">Dependency line</h3>
            <ol className="mt-4 space-y-3 pl-[22px]">
              {dependencyLine.map((step) => (
                <li key={step} className="text-[15px] leading-[1.5] text-[#24163A]">
                  {step}
                </li>
              ))}
            </ol>
            <p className="mt-5 text-[13px] leading-[1.55] text-[#4A4458]">
              People reassess the dependent checks. Nothing here implies they update on their own.
            </p>
          </Reveal>

          <Reveal delay={0.16} className="h-full">
            <Photo
              src="/images/readiness/changes-baseball-batter-pointing-dugout.webp"
              alt="A baseball batter in a navy helmet crouched beside his bat, pointing towards the field"
              sizes="(min-width: 1024px) 614px, 90vw"
              className={`aspect-[614/245] w-full border ${line} lg:aspect-auto lg:h-full lg:min-h-[245px]`}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
