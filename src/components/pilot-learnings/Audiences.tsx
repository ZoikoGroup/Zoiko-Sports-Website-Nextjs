import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { altBg, Lead, line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

const audiences = [
  {
    title: "League / competition director",
    question: "Do observed findings reflect event formats and partner organizations comparable to ours?",
    note: "Cohort and methodology context; never a guaranteed outcome.",
  },
  {
    title: "Venue operations leader",
    question: "Can I review handoffs and readiness constraints without exposing site-specific procedures?",
    note: "Published insight never implies venue certification.",
  },
  {
    title: "Researcher / journalist",
    question: "Can I locate dates, authorship, evidence type and a correction path?",
    note: "Observed findings stay distinct from editorial interpretation.",
  },
  {
    title: "Club or team operations",
    question: "What does participation effort and information-sharing actually involve?",
    note: "Club and participant data boundaries respected throughout.",
  },
];

export function Audiences() {
  return (
    <section className={`border-b ${line} ${altBg} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[780px]">
          <SectionTitle>Built to answer one trust check per audience.</SectionTitle>
          <Lead className="mt-3.5">
            Each reader is assessing whether an observation resembles their own operating context — not browsing a
            results leaderboard.
          </Lead>
        </Reveal>

        <div className="mt-9 grid gap-6 lg:grid-cols-[1fr_607px]">
          <RevealGroup className="grid gap-6 sm:grid-cols-2">
            {audiences.map((a) => (
              <RevealItem
                key={a.title}
                className={`flex h-full flex-col rounded-[14px] border ${line} bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-24px_rgba(29,20,51,0.35)]`}
              >
                <h3 className="font-heading text-[16px] font-bold leading-[1.4] text-[#24163A]">{a.title}</h3>
                <p className="mt-2.5 text-[14px] leading-[1.6] text-ink-muted">{a.question}</p>
                <p className="mt-4 text-[12.5px] leading-[1.55] text-[#9C96A8]">{a.note}</p>
              </RevealItem>
            ))}
          </RevealGroup>

          <Reveal delay={0.2} className="min-h-[300px]">
            <Photo
              src="/images/pilot-learnings/audiences-tennis-serve-clay-court.webp"
              alt="A tennis player in a lilac top reaching up to serve on a clay court"
              sizes="(min-width: 1024px) 607px, 95vw"
              imgClassName="object-[50%_25%]"
              className={`h-full min-h-[300px] w-full border ${line}`}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
