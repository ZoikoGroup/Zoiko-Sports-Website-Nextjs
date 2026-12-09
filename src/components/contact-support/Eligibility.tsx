import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { altBg, Lead, line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

const audiences = [
  {
    title: "Contracted organization contact",
    text: "Understand covered issues, channel and hours once verified.",
    note: "A contract alone does not prove entitlement for every user or module.",
  },
  {
    title: "Organizer operations lead",
    text: "Request help with permitted workspace context.",
    note: "No cross-organization record reading or approval authority.",
  },
  {
    title: "Club / team operator",
    text: "Find the correct pathway for a task they are authorized to perform.",
    note: "No broad account visibility or forced identity disclosure.",
  },
  {
    title: "Noncontracted prospect",
    text: "Use general Contact, or a pilot request if staffed.",
    note: "Cannot self-issue a support case or claim eligibility.",
  },
  {
    title: "Support agent / lead (future, internal)",
    text: "Triage and respond within strict org/event access.",
    note: "Proposed only — no staffed agents or case software exist today.",
  },
  {
    title: "Privacy / security reviewer (future, internal)",
    text: "Review privacy and safety boundaries before publication.",
    note: "No direct access outside an approved review purpose.",
  },
];

export function Eligibility() {
  return (
    <section className={`${altBg} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[780px]">
          <SectionTitle>Eligibility depends on who you are — never on being signed in alone.</SectionTitle>
          <Lead className="mt-3.5">
            Each audience has a distinct boundary. Authentication is never treated as automatic support entitlement.
          </Lead>
        </Reveal>

        <div className="mt-9 grid gap-6 lg:grid-cols-[1fr_292px]">
          <RevealGroup className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {audiences.map((a) => (
              <RevealItem
                key={a.title}
                className={`flex h-full flex-col rounded-[14px] border ${line} bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-24px_rgba(29,20,51,0.35)]`}
              >
                <h3 className="font-heading text-[16px] font-bold text-[#24163A]">{a.title}</h3>
                <p className="mt-2.5 text-[14px] leading-[1.6] text-ink-muted">{a.text}</p>
                <p className={`mt-3.5 border-t ${line} pt-2.5 text-[12.5px] italic leading-[1.55] text-[#9C96A8]`}>
                  {a.note}
                </p>
              </RevealItem>
            ))}
          </RevealGroup>

          <Reveal delay={0.2} className="mx-auto w-full max-w-[292px] lg:max-w-none">
            <Photo
              src="/images/contact-support/eligibility-volleyball-spike-jump.webp"
              alt="A volleyball player in a red number 2 kit leaping high to spike as a teammate watches"
              sizes="292px"
              imgClassName="object-center"
              className={`aspect-[292/450] h-full w-full border ${line} lg:aspect-auto`}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
