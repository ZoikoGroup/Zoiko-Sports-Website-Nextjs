import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { altBg, Lead, line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

const jobs = [
  {
    title: "Organizer",
    text: "Understand the approved sequence for planned event setup, responsibilities, changes and review — without being told the product can execute an unverified step.",
  },
  {
    title: "Venue operator",
    text: "Understand ownership, evidence and notification boundaries, without software claims that a venue is safe or operationally cleared.",
  },
  {
    title: "Club lead",
    text: "Find role-appropriate participation guidance, and distinguish information received from actual decision authority.",
  },
  {
    title: "Content owner",
    text: "Keep a guide accurate across software revisions, role permissions, accessibility checks and claim withdrawal.",
  },
  {
    title: "Editorial & publishing",
    text: "Render only useful current guides; defer search and filters until volume justifies them; keep nav and footer honest.",
  },
  {
    title: "Evaluator",
    text: "Identify which workflows are released or scoped for a pilot, the applicable market, and prerequisites before contacting staff.",
  },
];

export function SixJobs() {
  return (
    <section className={`${altBg} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[760px]">
          <SectionTitle>Six jobs this destination is built around.</SectionTitle>
          <Lead className="mt-3.5">
            Each role needs a different boundary made explicit — never the same generic disclaimer repeated once for
            everyone.
          </Lead>
        </Reveal>

        <div className="mt-9 grid gap-6 lg:grid-cols-[1fr_302px]">
          <RevealGroup className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {jobs.map((j) => (
              <RevealItem
                key={j.title}
                className={`h-full rounded-[14px] border ${line} bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-24px_rgba(29,20,51,0.35)]`}
              >
                <h3 className="font-heading text-[16px] font-bold text-[#24163A]">{j.title}</h3>
                <p className="mt-2.5 text-[14px] leading-[1.6] text-ink-muted">{j.text}</p>
              </RevealItem>
            ))}
          </RevealGroup>

          <Reveal delay={0.2} className="mx-auto w-full max-w-[302px] lg:max-w-none">
            <Photo
              src="/images/product-guides/jobs-tennis-clay-forehand-ready.webp"
              alt="A tennis player in a light-blue sleeveless top setting up a forehand on a clay court"
              sizes="302px"
              imgClassName="object-[50%_30%]"
              className={`aspect-[302/398] h-full w-full border ${line} lg:aspect-auto`}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
