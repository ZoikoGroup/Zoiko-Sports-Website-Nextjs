import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { altBg, Lead, line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

const failureModes = [
  {
    code: "A",
    title: "The organizer changes the fixture window",
    text: "The new timing is agreed with one party and reaches the others as a forwarded message, or not at all.",
  },
  {
    code: "B",
    title: "The venue needs staffing confirmation",
    text: "Entry flow and stewarding depend on the time, but the venue is working from the earlier version.",
  },
];

export function WhyHandoffsFail() {
  return (
    <section className={`${altBg} ${sectionPad}`}>
      <div className={`${wrap} grid gap-5 lg:grid-cols-3 lg:items-start`}>
        <Reveal className="lg:col-span-2">
          <SectionTitle>Why handoffs fail.</SectionTitle>
          <Lead className="mt-3.5 max-w-[780px]">
            A schedule update, a venue constraint and a club communication often travel separately. Each organization is
            right about its own piece, and no one holds the whole picture.
          </Lead>

          <RevealGroup className="mt-8 grid gap-2.5 sm:grid-cols-2">
            {failureModes.map((item) => (
              <RevealItem
                key={item.code}
                className={`flex h-full flex-col rounded-2xl border ${line} bg-white p-7`}
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#24163A] font-heading text-[13px] font-extrabold text-[#FDCF24]">
                  {item.code}
                </span>
                <h3 className="mt-3 font-heading text-[19px] font-extrabold leading-[1.3] text-[#24163A]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-[1.6] text-[#5D5670]">{item.text}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </Reveal>

        <Reveal delay={0.1} className="lg:h-full">
          <Photo
            src="/images/cross-organization-coordination/handoffs-volleyball-dig.webp"
            alt="A volleyball player diving low on court to dig the ball"
            sizes="(min-width: 1024px) 420px, 95vw"
            imgClassName="object-center"
            className={`aspect-[420/378] w-full border ${line} bg-white lg:h-full`}
          />
        </Reveal>
      </div>
    </section>
  );
}
