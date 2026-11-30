import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { cream, divider, Lead, line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

// The design shows four cards in this order (G3 is not shown) — kept as designed, flagged for review.
const states = [
  {
    tag: "Present stance",
    title: "G0 · Withheld (default)",
    text: "API Status is not an active link on any live surface. Guessed routes receive the standard safe 404.",
  },
  {
    tag: "Needs sandbox signoff",
    title: "G1 · Internal validation",
    text: "Private staging with synthetic statuses, reviewed only by Product, SRE and Security.",
  },
  {
    tag: "Needs rollback signoff",
    title: "G4 · Suspended / withdrawn",
    text: "Unsupported components withdrawn, public mirrors purged, sanitized history preserved.",
  },
  {
    tag: "Needs operational signoff",
    title: "G2 · Limited private use",
    text: "A signed, monitored surface for named pilot participants only — no public claims.",
  },
];

export function ReleaseStates() {
  return (
    <section className={`bg-white ${divider} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[770px]">
          <SectionTitle>Five release states, G0 by default.</SectionTitle>
          <Lead className="mt-4">
            The page sits at G0 today — withheld from every live surface. Moving forward requires named evidence owners
            at each step, never a design approval alone.
          </Lead>
        </Reveal>

        <div className="mt-9 grid gap-6 lg:grid-cols-[1fr_608px]">
          <RevealGroup className="grid gap-6 sm:grid-cols-2">
            {states.map((s) => (
              <RevealItem
                key={s.title}
                className={`flex h-full flex-col items-start rounded-2xl border ${line} ${cream} px-6 py-6 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_18px_40px_-24px_rgba(29,20,51,0.35)]`}
              >
                <span className="rounded-full bg-[#ECEAE3] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-ink/50">
                  {s.tag}
                </span>
                <h3 className="mt-3 font-heading text-[16px] font-semibold text-ink">{s.title}</h3>
                <p className="mt-2.5 text-[13.5px] leading-[1.6] text-ink-muted">{s.text}</p>
              </RevealItem>
            ))}
          </RevealGroup>

          <Reveal delay={0.1}>
            <Photo
              src="/images/api-status/states-f1-driver-exit.webp"
              alt="A racing driver in a blue and yellow suit climbing out of his car in the pit lane"
              sizes="(min-width: 1024px) 608px, 92vw"
              className={`aspect-[608/376] w-full border ${line} lg:aspect-auto lg:h-full`}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
