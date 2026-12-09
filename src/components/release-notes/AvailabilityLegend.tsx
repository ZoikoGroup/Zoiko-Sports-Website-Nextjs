import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { altBg, Lead, line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

const states = [
  {
    label: "Limited rollout",
    text: "Available to a specific verified cohort, market or pilot group only — not yet everyone.",
  },
  {
    label: "General availability (verified)",
    text: "Confirmed live for the stated general audience — never assumed company-wide.",
  },
  {
    label: "Paused / rolled back",
    text: "Temporarily reverted; the change is not currently available despite an earlier note.",
  },
];

export function AvailabilityLegend() {
  return (
    <section id="availability-legend" className={`scroll-mt-24 ${altBg} ${sectionPad}`}>
      <div className={`${wrap} grid gap-6 lg:grid-cols-[1fr_292px]`}>
        <div>
          <Reveal className="max-w-[760px]">
            <SectionTitle>Availability legend</SectionTitle>
            <Lead className="mt-3.5">
              Shown beside every card and detail heading, on every screen width — availability is never buried in an
              accordion or implied by a color alone.
            </Lead>
          </Reveal>

          <RevealGroup className="mt-9 grid gap-6 sm:grid-cols-3">
            {states.map((s) => (
              <RevealItem
                key={s.label}
                className={`h-full rounded-[14px] border ${line} bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-24px_rgba(29,20,51,0.35)]`}
              >
                <span className="inline-flex rounded-full bg-[#F1EFE8] px-3 py-1.5 font-heading text-[12.5px] font-bold text-[#24163A]">
                  {s.label}
                </span>
                <p className="mt-3 text-[13.5px] leading-[1.6] text-ink-muted">{s.text}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>

        <Reveal delay={0.2} className="mx-auto w-full max-w-[292px] lg:max-w-none">
          <Photo
            src="/images/release-notes/legend-rugby-player-ball-carry.webp"
            alt="A rugby player in a grey and black jersey carrying the ball in one arm as he runs forward"
            sizes="292px"
            imgClassName="object-[50%_25%]"
            className={`aspect-[292/293] h-full w-full border ${line}`}
          />
        </Reveal>
      </div>
    </section>
  );
}
