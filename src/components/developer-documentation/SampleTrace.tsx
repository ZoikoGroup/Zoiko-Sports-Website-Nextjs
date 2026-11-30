import { Reveal } from "@/components/ui/Reveal";
import { altBg, divider, Label, Lead, line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

const fields = [
  { label: "Event name", value: "schedule.changed (fictional, non-operational)" },
  { label: "Transport sent", value: "12:04:02 — queued for delivery" },
  { label: "Transport delivered", value: "12:04:05 — HTTP 200 received from subscriber" },
  { label: "Human acknowledgment", value: "Pending — stewarding lead has not yet confirmed" },
];

export function SampleTrace() {
  return (
    <section className={`${altBg} ${divider} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[740px]">
          <span className="inline-block rounded-full bg-[#ECEAE3] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-ink/50">
            Illustrative scenario · Fictional static sample
          </span>
          <SectionTitle className="mt-3">A sample event trace, not a live webhook delivery.</SectionTitle>
          <Lead className="mt-4">
            No webhook, API call or live subscriber exists behind this sample. It illustrates why transport state,
            human acknowledgment and an authorized decision are recorded separately.
          </Lead>
        </Reveal>

        <div className="mt-8 grid gap-7 lg:grid-cols-[505px_1fr]">
          <Reveal className={`rounded-2xl border ${line} bg-white px-6 py-7 sm:px-8`}>
            <h3 className="pb-4 font-heading text-[15px] font-semibold text-ink">
              schedule.changed · Riverside Invitational (fictional)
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
              src="/images/developer-documentation/trace-fencing-lunge.webp"
              alt="Two fencers mid-bout, one leaping through the air as the other lunges with a raised fist"
              sizes="(min-width: 1024px) 710px, 92vw"
              className={`aspect-[706/361] w-full border ${line} lg:aspect-auto lg:h-full lg:min-h-[340px]`}
            />
          </Reveal>
        </div>

        <p className="mt-8 text-[12.5px] text-ink/45">
          Illustrative static trace — fictional event and organization. No delivery above is ever read as an
          authorized human decision.
        </p>
      </div>
    </section>
  );
}
