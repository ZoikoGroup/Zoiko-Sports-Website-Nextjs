import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { altBg, cream, Label, Lead, line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

const fields = [
  { title: "Requirement", text: "What must be in place." },
  { title: "Owner", text: "The organization responsible." },
  { title: "Due date", text: "When it is needed, tied to the event." },
  { title: "Blocked on", text: "What it is waiting for." },
  { title: "Review state", text: "Where it stands in review." },
];

const scenario = [
  { label: "Baseline", title: "Kick-off set for 2:00 p.m.", text: "Organizer holds fixture timing." },
  { label: "Request", title: "Proposed change to 3:00 p.m.", text: "A request, not yet a decision." },
  {
    label: "Review",
    title: "Impacted checks, assignments and communications are reviewed",
    text: "Venue access plan and club travel instructions may need re-confirmation. Due times may change.",
  },
  {
    label: "Decision",
    title: "Authorized party decides",
    text: "Recording the decision depends on a separate decision-records capability.",
  },
];

const cardHover = "transition-shadow duration-300 hover:shadow-[0_14px_30px_-20px_rgba(36,22,58,0.35)]";

export function ReadinessDependencies() {
  return (
    <section className={`border-y ${line} ${altBg} ${sectionPad}`}>
      <div className={wrap}>
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-10">
          <Reveal>
            <SectionTitle>Readiness dependencies.</SectionTitle>
            <Lead className="mt-5 max-w-[540px]">
              Each dependency has a responsible organization and a review path in the conceptual model.
            </Lead>
            <p className="mt-4 text-[14px] text-[#4A4458]">Planning attaches the checks. It never certifies venue safety.</p>
            <Link
              href="/platform/readiness"
              className="group mt-5 inline-block font-heading text-[14.5px] font-bold text-[#4B3C78] underline underline-offset-4 transition-colors duration-300 hover:text-brand-blue"
            >
              How readiness is organized{" "}
              <span aria-hidden className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>
          </Reveal>

          <ul className="grid content-start gap-3 sm:grid-cols-3">
            {fields.map((f, i) => (
              <li key={f.title}>
                <Reveal delay={i * 0.06} className={`h-full rounded-[10px] border ${line} bg-white px-4 py-5 ${cardHover}`}>
                  <p className="font-heading text-[14.5px] font-bold text-[#24163A]">{f.title}</p>
                  <p className="mt-1.5 text-[13px] leading-[1.5] text-[#4A4458]">{f.text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>

        <Reveal delay={0.08} className={`mt-8 rounded-[20px] border ${line} bg-white p-6 sm:p-10`}>
          <span className="inline-flex items-center rounded-full bg-[#FDCF24] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.06em] text-[#24163A]">
            Illustrative scenario — a changed start time
          </span>
          <h3 className="mt-4 text-[clamp(1.5rem,2.4vw,1.9rem)] font-extrabold leading-[1.2] tracking-tight text-[#24163A]">
            When the start time moves.
          </h3>
          <Lead className="mt-4 max-w-[790px] text-[15px]">
            Communications and acknowledgments are scoped during a pilot design discussion. A changed start time shows
            how a request moves through review, without assuming anything is sent automatically.
          </Lead>

          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_minmax(0,570px)]">
            {scenario.map((s, i) => (
              <div
                key={s.label}
                className={`rounded-[12px] border ${line} ${cream} p-5 ${cardHover} ${
                  i < 2 ? "lg:row-start-1" : "lg:row-start-2"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span className="grid h-[22px] w-[22px] place-items-center rounded-full bg-[#24163A] text-[11px] font-bold text-[#FDCF24]">
                    {i + 1}
                  </span>
                  <Label className="text-[11.5px] text-[#4A4458]">{s.label}</Label>
                </div>
                <p className="mt-3 font-heading text-[15px] font-bold leading-[1.35] text-[#24163A]">{s.title}</p>
                <p className="mt-2 text-[13.5px] leading-[1.55] text-[#4A4458]">{s.text}</p>
              </div>
            ))}

            <Photo
              src="/images/event-planning/scenario-basketball-player-drive-gold-kit.webp"
              alt="A basketball player in a gold number 8 jersey driving to the basket with the ball"
              sizes="(min-width: 1024px) 570px, 90vw"
              className="aspect-[570/381] w-full sm:col-span-2 lg:col-span-1 lg:col-start-3 lg:row-span-2 lg:row-start-1 lg:aspect-auto lg:h-full lg:min-h-[381px]"
            />
          </div>
        </Reveal>

        <Reveal className="mt-8 rounded-[16px] bg-[#24163A] px-7 py-8 sm:px-8">
          <h2 className="font-heading text-[clamp(1.4rem,2.2vw,1.75rem)] font-bold leading-[1.25] text-[#FDCF24]">
            Authority disclosure
          </h2>
          <p className="mt-3 max-w-[1040px] text-[15px] leading-[1.75] text-[#F6F5F0]/85 lg:pl-[180px]">
            Zoiko Sports supports coordination; it does not replace a competition organizer’s rules, a venue operator’s
            safety responsibilities, or any participant’s required legal approvals. Published capability claims depend on
            the actual workflow and market approved for use.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
