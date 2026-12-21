import { Reveal } from "@/components/ui/Reveal";
import { altBg, Lead, line, Photo, SectionTitle, wrap } from "./shared";

export function ScheduleSource() {
  return (
    <section className={`border-y ${line} ${altBg} py-12 lg:py-11`}>
      <div className={`${wrap} grid items-center gap-10 lg:grid-cols-2 lg:gap-10`}>
        <Reveal>
          <SectionTitle>Schedule and its source.</SectionTitle>
          <Lead className="mt-5">We are designing an approach to connecting fixture timing with event preparation.</Lead>
          <p className="mt-4 text-[14px] text-[#4A4458]">The record below uses fictional typed examples only.</p>
        </Reveal>

        <Reveal delay={0.12}>
          <Photo
            src="/images/event-planning/schedule-javelin-thrower-release-orange-vest.webp"
            alt="A javelin thrower in an orange vest drawing back the javelin just before release in a stadium"
            sizes="(min-width: 1024px) 620px, 90vw"
            className={`aspect-[620/369] w-full border ${line}`}
          />
        </Reveal>
      </div>
    </section>
  );
}
