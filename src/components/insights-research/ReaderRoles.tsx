import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { cream, Lead, line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

const roles = [
  {
    title: "Unauthenticated reader",
    can: "Read only approved public articles and references.",
    cannot: "No draft, evidence registry, restricted record or reviewer identity.",
  },
  {
    title: "Competition organizer reader",
    can: "Read approved analysis for a verified, released scope.",
    cannot: "Cannot infer approvals or safety authority from an article.",
  },
  {
    title: "Press / research reader",
    can: "Read and cite public articles and references only.",
    cannot: "Cannot download restricted underlying datasets.",
  },
  {
    title: "Venue operator reader",
    can: "Read preparation and readiness analysis relevant to the role.",
    cannot: "No software venue-safety certification — local authority stays human.",
  },
];

export function ReaderRoles() {
  return (
    <section className={`border-y ${line} bg-white ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[760px]">
          <SectionTitle>Every reader role has an explicit boundary.</SectionTitle>
          <Lead className="mt-3.5">
            A role can read role-appropriate analysis. None of these roles can infer approvals, bypass access or claim
            another organization&apos;s records from an article.
          </Lead>
        </Reveal>

        <div className="mt-9 grid gap-6 lg:grid-cols-[1fr_627px]">
          <RevealGroup className="grid gap-6 sm:grid-cols-2">
            {roles.map((r) => (
              <RevealItem
                key={r.title}
                className={`flex h-full flex-col rounded-[14px] border ${line} ${cream} p-6 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_18px_40px_-24px_rgba(29,20,51,0.35)]`}
              >
                <h3 className="font-heading text-[15.5px] font-bold text-[#24163A]">{r.title}</h3>
                <p className="mt-2.5 flex-1 text-[14px] leading-[1.55] text-ink-muted">{r.can}</p>
                <p className={`mt-3.5 border-t ${line} pt-2.5 text-[12.5px] italic leading-[1.55] text-[#9C96A8]`}>
                  {r.cannot}
                </p>
              </RevealItem>
            ))}
          </RevealGroup>

          <Reveal delay={0.2} className={`min-h-[300px] overflow-hidden rounded-[14px] border ${line} ${cream}`}>
            <Photo
              src="/images/insights-research/roles-tennis-forehand-blue-backdrop.webp"
              alt="A tennis player in a white headband loading a forehand in front of a blue stadium backdrop"
              sizes="(min-width: 1024px) 627px, 95vw"
              imgClassName="object-[50%_35%]"
              className="h-full min-h-[300px] w-full rounded-none"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
