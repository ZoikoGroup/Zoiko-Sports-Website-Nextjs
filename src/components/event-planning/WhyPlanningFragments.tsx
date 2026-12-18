import { Reveal } from "@/components/ui/Reveal";
import { altBg, line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

const failures = [
  {
    title: "The schedule changes",
    text: "The organizer moves a start time. The change is agreed in one place and recorded in only some of the others.",
  },
  {
    title: "Venue work is not updated",
    text: "The venue team’s access plan and pre-event checks still assume the earlier time.",
  },
  {
    title: "A club receives stale instructions",
    text: "Travel and arrival instructions reach the club with the old timing, and no one realizes until it matters.",
  },
];

export function WhyPlanningFragments() {
  return (
    <section className={`border-b ${line} ${altBg} ${sectionPad}`}>
      <div className={wrap}>
        <div className="grid items-end gap-10 lg:grid-cols-[1fr_minmax(0,415px)] lg:gap-10">
          <Reveal>
            <p className="max-w-[790px] font-heading text-[clamp(1.1rem,1.7vw,1.4rem)] font-semibold leading-[1.6] text-[#24163A]">
              Event planning is not only setting a fixture date. It includes keeping the event context, required
              preparation, accountable organizations and relevant changes aligned. Zoiko Sports focuses first on the
              coordination between competition organizers and venues, with the wider operating and intelligence
              platform developing progressively as capabilities are validated.
            </p>
            <SectionTitle className="mt-7">Why planning fragments across organizations.</SectionTitle>
          </Reveal>

          <Reveal delay={0.12}>
            <Photo
              src="/images/event-planning/intro-tennis-player-serve-clay-court.webp"
              alt="A tennis player in a teal dress reaching up to serve on a red clay court"
              sizes="(min-width: 1024px) 415px, 90vw"
              className={`mx-auto aspect-[415/278] w-full max-w-[415px] border ${line}`}
            />
          </Reveal>
        </div>

        <ol className="mt-9 grid gap-4 md:grid-cols-3 md:gap-0">
          {failures.map((f, i) => (
            <li key={f.title}>
              <Reveal
                delay={i * 0.08}
                className={`h-full rounded-[16px] border ${line} bg-white p-7 transition-shadow duration-300 hover:shadow-[0_14px_30px_-20px_rgba(36,22,58,0.35)]`}
              >
                <span className="grid h-[30px] w-[30px] place-items-center rounded-full bg-[#24163A] text-[12px] font-bold text-[#FDCF24]">
                  {i + 1}
                </span>
                <h3 className="mt-5 font-heading text-[18px] font-bold text-[#24163A]">{f.title}</h3>
                <p className="mt-3 text-[14.5px] leading-[1.65] text-[#4A4458]">{f.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
