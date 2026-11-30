import { Reveal } from "@/components/ui/Reveal";
import { altBg, divider, Label, Lead, line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

const fields = [
  { label: "Equipment exception", value: "EX-104 Turnstile 4 restored — 12:07 PDT" },
  { label: "Related exception", value: "EX-105 backlog persisted — 12:10 PDT" },
  { label: "Human decision", value: "Competition Director approved revised entry flow — 12:15–12:25 PDT" },
  { label: "Status", value: "Fictional static illustration — not a live API feed" },
];

export function SampleDecision() {
  return (
    <section id="delivery-vs-approval" className={`scroll-mt-24 ${altBg} ${divider} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[740px]">
          <span className="inline-block rounded-full bg-[#ECEAE3] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-ink/50">
            Illustrative workflow · Fictional sample data · Not a live connection
          </span>
          <SectionTitle className="mt-3">A sample decision, not a live feed.</SectionTitle>
          <Lead className="mt-4">
            No API generated this fictional Riverside/Northfield sample. It illustrates how a technical delivery and a
            human acknowledgment would be recorded as separate, timestamped facts.
          </Lead>
        </Reveal>

        <div className="mt-8 grid gap-7 lg:grid-cols-[505px_1fr]">
          <Reveal className={`rounded-2xl border ${line} bg-white px-6 py-7 sm:px-8`}>
            <h3 className="pb-4 font-heading text-[15px] font-semibold text-ink">
              Riverside Invitational · Northfield Arena
            </h3>
            <dl>
              {fields.map((f) => (
                <div key={f.label} className={`border-t ${line} py-4`}>
                  <dt>
                    <Label className="!text-[10.5px] !tracking-[0.1em]">{f.label}</Label>
                  </dt>
                  <dd className="mt-1 text-[14px] font-medium leading-[1.5] text-ink/85">{f.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={0.1}>
            <Photo
              src="/images/api-and-webhooks/sample-tennis-serve.webp"
              alt="A tennis player in a red headband reaching up into a serve on a blue court"
              sizes="(min-width: 1024px) 710px, 92vw"
              className={`aspect-[707/361] w-full border ${line} lg:aspect-auto lg:h-full lg:min-h-[340px]`}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
