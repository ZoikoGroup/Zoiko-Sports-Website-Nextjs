import { Reveal } from "@/components/ui/Reveal";
import { altBg, Lead, line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

const problems = [
  {
    title: "Schedules drift apart",
    text: "Each organization keeps its own copy of the plan. When something moves, not every copy moves with it.",
  },
  {
    title: "Venue dependencies stay hidden",
    text: "What a venue must finish before an event is often known to one team and discovered by another at the last minute.",
  },
];

export function FixtureProblem() {
  return (
    <section className={`${altBg} ${sectionPad}`}>
      <div className={`${wrap} grid gap-10 lg:grid-cols-[1fr_minmax(0,413px)] lg:gap-0`}>
        <div>
          <Reveal className="max-w-[760px]">
            <SectionTitle>One fixture. Several teams. Different systems.</SectionTitle>
            <Lead className="mt-5">
              One event can involve a competition organizer, venue team, clubs and service partners, each with different
              responsibilities. Zoiko Sports is being designed to help those organizations align the event context,
              readiness work and decisions while preserving clear accountability.
            </Lead>
          </Reveal>

          <div className="mt-9 grid gap-4 sm:grid-cols-2 sm:gap-0">
            {problems.map((p, i) => (
              <Reveal
                key={p.title}
                delay={0.1 + i * 0.1}
                className={`h-full rounded-[16px] border ${line} bg-white p-7 transition-shadow duration-300 hover:shadow-[0_14px_30px_-20px_rgba(36,22,58,0.35)]`}
              >
                <h3 className="font-heading text-[18px] font-bold text-[#24163A]">{p.title}</h3>
                <p className="mt-3 text-[14.5px] leading-[1.7] text-[#4A4458]">{p.text}</p>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={0.15} className="lg:h-full">
          <Photo
            src="/images/platform-overview/problem-hurdler-clearing-hurdle-track.webp"
            alt="A hurdler in an orange and blue kit stretching over a hurdle on a red running track"
            sizes="(min-width: 1024px) 413px, 90vw"
            className="mx-auto aspect-[413/379] w-full max-w-[413px] lg:aspect-auto lg:h-full"
          />
        </Reveal>
      </div>
    </section>
  );
}
