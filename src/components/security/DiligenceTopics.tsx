import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { altBg, divider, Lead, line, Photo, sectionPad, SectionTitle, StatusPill, wrap } from "./shared";

const topics = [
  {
    title: "Identity & access",
    status: "Under review",
    text: "Account lifecycle, privileged access and sign-in questions a reviewer typically raises.",
  },
  {
    title: "Information handling",
    status: "Not published",
    text: "Data purpose, permission and audit principles — without an invented encryption or retention figure.",
  },
  {
    title: "Organization boundary",
    text: "How access is scoped by organization, event, role, record and action.",
  },
  {
    title: "Assurance evidence",
    status: "See register",
    text: "The claim register itself — owner, scope and review date behind every public statement.",
  },
  {
    title: "Integrations & exchange",
    status: "Under review",
    text: "Categories a review would cover for an API or identity-federation connection.",
  },
  {
    title: "Incident & continuity",
    status: "Not published",
    text: "What to ask about response process, without an assumed timeline or commitment.",
  },
];

export function DiligenceTopics() {
  return (
    <section className={`${altBg} ${divider} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[800px]">
          <SectionTitle>Six topics a diligence review usually covers.</SectionTitle>
          <Lead className="mt-4">
            Pick a topic to see what is currently published, under review, or not yet published — never an empty card.
          </Lead>
        </Reveal>

        <div className="mt-9 grid gap-5 lg:grid-cols-[1fr_500px]">
          <RevealGroup className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {topics.map((t) => (
              <RevealItem
                key={t.title}
                className={`flex h-full flex-col rounded-xl border ${line} bg-white px-6 py-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-24px_rgba(29,20,51,0.35)]`}
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-heading text-[16px] font-semibold leading-snug text-ink">{t.title}</h3>
                  {t.status && <StatusPill>{t.status}</StatusPill>}
                </div>
                <p className="mt-2.5 text-[14px] leading-[1.6] text-ink-muted">{t.text}</p>
              </RevealItem>
            ))}
          </RevealGroup>

          <Reveal delay={0.2} className="min-h-[320px]">
            <Photo
              src="/images/security/topics-tennis-celebration.webp"
              alt="A tennis player clenching her fist and shouting in celebration during a match"
              sizes="(min-width: 1024px) 500px, 95vw"
              className="h-full min-h-[320px] w-full"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
