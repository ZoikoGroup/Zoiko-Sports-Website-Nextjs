import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { altBg, Lead, line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

// NOTE: the heading says "Eight audiences" but the design shows six cards — built as shown.
const audiences = [
  {
    title: "Competition director",
    text: "Locate real discussion relevant to inter-organization event readiness, scheduling and exceptions.",
    note: "An event invitation never proves platform or market availability.",
  },
  {
    title: "Venue operations lead",
    text: "Check operational theme, agenda, language, time zone and access needs before attendance.",
    note: "Educational material is never venue safety or official approval.",
  },
  {
    title: "Club operations lead",
    text: "Find an applicable session and clear join or contact instructions.",
    note: "Public event registration never grants event product data access.",
  },
  {
    title: "Accessibility participant",
    text: "Confirm captions, transcript, alternative format and how to request accommodation.",
    note: "Never forced to disclose medical or disability detail publicly.",
  },
  {
    title: "Invited stakeholder",
    text: "Accept invitation only to the intended event identity; manage reschedule or cancellation.",
    note: "An email invitation never creates organization or tenant rights.",
  },
  {
    title: "Content / event owner",
    text: "Create draft, validate speaker rights and comms, approve public detail, monitor the lifecycle.",
    note: "No publish without separate Legal, Privacy and Accessibility approval.",
  },
];

export function Audiences() {
  return (
    <section className={`${altBg} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[760px]">
          <SectionTitle>Eight audiences this destination is built around.</SectionTitle>
          <Lead className="mt-3.5">
            Each visitor needs a different trust boundary made explicit — never one generic disclaimer repeated for
            everyone.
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
                <p className="mt-2.5 flex-1 text-[14px] leading-[1.6] text-ink-muted">{a.text}</p>
                <p className={`mt-3.5 border-t ${line} pt-2.5 text-[12.5px] italic leading-[1.55] text-[#9C96A8]`}>
                  {a.note}
                </p>
              </RevealItem>
            ))}
          </RevealGroup>

          <Reveal delay={0.2} className="mx-auto w-full max-w-[292px] lg:max-w-none">
            <Photo
              src="/images/events-webinars/audiences-footballer-strike-night-pitch.webp"
              alt="A footballer in a black number 17 kit striking the ball on a floodlit pitch"
              sizes="292px"
              imgClassName="object-center"
              className={`aspect-[292/442] h-full w-full border ${line} lg:aspect-auto`}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
