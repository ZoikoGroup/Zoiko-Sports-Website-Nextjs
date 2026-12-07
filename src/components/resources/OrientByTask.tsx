import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { altBg, Lead, line, Photo, sectionPad, SectionTitle, StatusPill, wrap } from "./shared";

// NOTE: the copy says "Five tasks" but the design shows four cards — built as shown.
const tasks = [
  {
    title: "Plan an event",
    text: "Understand how leagues and venues coordinate scheduling and readiness before event day.",
  },
  {
    title: "Prepare a venue",
    text: "Readiness handoffs and responsibilities between organizer and venue.",
  },
  {
    title: "Explore evidence",
    text: "How a public claim is scoped, owned, reviewed and withdrawn.",
  },
  {
    title: "Coordinate changes",
    text: "How schedule changes, exceptions and approvals move through review.",
  },
];

export function OrientByTask() {
  return (
    <section className={`${altBg} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[740px]">
          <SectionTitle>Orient by task, before content type.</SectionTitle>
          <Lead className="mt-3.5">
            Five tasks recur when leagues, clubs and venues look for guidance. Each activates a link only once a
            truthful, reviewed resource exists to answer it — never a placeholder.
          </Lead>
        </Reveal>

        <div className="mt-9 grid gap-6 lg:grid-cols-[1fr_627px]">
          <RevealGroup className="grid gap-6 sm:grid-cols-2">
            {tasks.map((t) => (
              <RevealItem
                key={t.title}
                className={`flex h-full flex-col rounded-[14px] border ${line} bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-24px_rgba(29,20,51,0.35)]`}
              >
                <h3 className="font-heading text-[16px] font-bold text-[#24163A]">{t.title}</h3>
                <p className="mt-2.5 flex-1 text-[14px] leading-[1.6] text-ink-muted">{t.text}</p>
                <StatusPill className="mt-4 self-start text-[9.5px]">Awaiting approved resource</StatusPill>
              </RevealItem>
            ))}
          </RevealGroup>

          <Reveal delay={0.2} className="min-h-[300px]">
            <Photo
              src="/images/resources/tasks-football-bicycle-kick.webp"
              alt="A footballer in a white kit mid-air performing an overhead bicycle kick"
              sizes="(min-width: 1024px) 627px, 95vw"
              imgClassName="object-[50%_35%]"
              className={`h-full min-h-[300px] w-full border ${line}`}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
