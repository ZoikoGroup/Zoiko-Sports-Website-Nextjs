import { Reveal } from "@/components/ui/Reveal";
import { altBg, Label, Lead, line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

const fields = [
  { name: "event_id / title / summary", text: "Stable identifier and the one-line reason a reader would attend." },
  {
    name: "verified mode & timing",
    text: "Webinar, in-person, hybrid or on-demand, with start time, IANA zone and duration.",
  },
  { name: "approved host, topic, organizer", text: "Who is presenting, what it covers and which entity is accountable." },
  {
    name: "status",
    text: "Upcoming, recording-ready, canceled or withdrawn — a card is removed, never shown broken.",
  },
];

export function EventCardSchema() {
  return (
    <section className={`${altBg} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[740px]">
          <SectionTitle>The event card schema, and why the index is empty today.</SectionTitle>
          <Lead className="mt-3.5">
            Every card would carry the same typed fields and claim check at render — no disabled promise ever stands in
            for a published, verified session.
          </Lead>
        </Reveal>

        <div className="mt-9 grid gap-6 lg:grid-cols-[507px_1fr]">
          <Reveal delay={0.1} className={`rounded-[14px] border ${line} bg-[#FCFBF8] p-6`}>
            <Label>Card schema</Label>
            <ul className="mt-3.5 space-y-3">
              {fields.map((f) => (
                <li key={f.name} className={`border-t ${line} pt-2.5`}>
                  <h3 className="font-heading text-[14px] font-bold text-[#24163A]">{f.name}</h3>
                  <p className="mt-0.5 text-[13px] leading-[1.5] text-ink-muted">{f.text}</p>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.2} className="min-h-[280px]">
            <Photo
              src="/images/events-webinars/schema-long-jumper-landing.webp"
              alt="A long jumper in a light blue top and bib number 78 reaching forward as she lands"
              sizes="(min-width: 1024px) 708px, 95vw"
              imgClassName="object-[50%_30%]"
              className="h-full min-h-[280px] w-full border border-dashed border-[#24163A]/40"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
