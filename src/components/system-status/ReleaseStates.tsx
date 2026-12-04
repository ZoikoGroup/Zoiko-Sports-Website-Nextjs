import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { cream, divider, Lead, line, Photo, sectionPad, SectionTitle, StatusPill, wrap } from "./shared";

// The design shows four cards in this order (SS3 is omitted here, matching Figma).
const states = [
  {
    tag: "PRESENT STANCE",
    title: "SS0 · Withheld (default)",
    text: "System Status is not an active link on any live surface. Guessed routes receive the standard safe 404.",
  },
  {
    tag: "NEEDS STAFFED SIGNOFF",
    title: "SS1 · Live limited",
    text: "One /status with approved scoped components, current observation and cautious incident notices.",
  },
  {
    tag: "NEEDS ROLLBACK SIGNOFF",
    title: "SS4 · Withdrawn",
    text: "Retracted public statements, atomic cache purge and an approved non-claim fallback.",
  },
  {
    tag: "NEEDS GOVERNANCE SIGNOFF",
    title: "SS2 · Live + history",
    text: "SS1 plus a retained incident/maintenance archive, with a visible completeness caveat.",
  },
];

export function ReleaseStates() {
  return (
    <section className={`border-b ${line} bg-white ${divider} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[760px]">
          <SectionTitle>Five release states, SS0 by default.</SectionTitle>
          <Lead className="mt-3.5">
            The route sits at SS0 today — withheld from every live surface. Moving forward requires named evidence
            owners at each step, never a design approval alone.
          </Lead>
        </Reveal>

        <div className="mt-9 grid gap-6 lg:grid-cols-[1fr_628px]">
          <RevealGroup className="grid gap-6 sm:grid-cols-2">
            {states.map((s) => (
              <RevealItem
                key={s.title}
                className={`flex h-full flex-col items-start rounded-[14px] border ${line} ${cream} p-6 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_18px_40px_-24px_rgba(29,20,51,0.35)]`}
              >
                <StatusPill>{s.tag}</StatusPill>
                <h3 className="mt-2.5 font-heading text-[16px] font-bold text-[#24163A]">{s.title}</h3>
                <p className="mt-2.5 text-[13.5px] leading-[1.55] text-ink-muted">{s.text}</p>
              </RevealItem>
            ))}
          </RevealGroup>

          <Reveal delay={0.1}>
            <Photo
              src="/images/system-status/states-tennis-blue-reach.webp"
              alt="A tennis player in a blue polo reaching low for a volley on a blue court"
              sizes="(min-width: 1024px) 628px, 95vw"
              imgClassName="object-[50%_36%]"
              className={`aspect-[628/375] w-full border ${line} lg:aspect-auto lg:h-full`}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
