import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { altBg, Lead, line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

const audiences = [
  {
    title: "League / organizer operations",
    text: "Which applicable change actually released, and how does it affect our existing workflow?",
    note: "Never discloses another organization's participation.",
  },
  {
    title: "Venue operations",
    text: "What changed and what are the known limitations?",
    note: "A note is never read as venue clearance or safety authorization.",
  },
  {
    title: "Club and officials leads",
    text: "Is this a notice, or something I must formally acknowledge?",
    note: "No inferred permission to access a private change.",
  },
  {
    title: "Existing contracted customer",
    text: "Does this change apply to our specific entitlement and market?",
    note: "No direct public access to tenant-specific notes.",
  },
  {
    title: "Prospective buyer",
    text: "What has substantively changed — and is this relevant to a pilot conversation?",
    note: "Never an invented release-subscription or demo promise.",
  },
  {
    title: "Partner / developer evaluator",
    text: "Is this interface actually published, or still withheld?",
    note: "A withheld API or integration change is never shown as generally available.",
  },
];

export function Audiences() {
  return (
    <section className={`${altBg} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[760px]">
          <SectionTitle>Built to answer one question per audience.</SectionTitle>
          <Lead className="mt-3.5">
            Each reader needs a different confirmation before acting on a change — never a single undifferentiated feed.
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
                <p className="mt-3.5 text-[12.5px] leading-[1.55] text-[#9C96A8]">{a.note}</p>
              </RevealItem>
            ))}
          </RevealGroup>

          <Reveal delay={0.2} className="mx-auto w-full max-w-[292px] lg:max-w-none">
            <Photo
              src="/images/release-notes/audiences-volleyball-diving-dig.webp"
              alt="A volleyball player in a navy kit lunging low across the court to dig the ball"
              sizes="292px"
              imgClassName="object-center"
              className={`aspect-[292/434] h-full w-full border ${line} lg:aspect-auto`}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
