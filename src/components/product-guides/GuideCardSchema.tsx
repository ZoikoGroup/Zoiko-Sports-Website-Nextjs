import { Reveal } from "@/components/ui/Reveal";
import { Label, Lead, line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

const fields = [
  { name: "guide_id / title / summary", text: "Stable identifier and the one-line answer the reader came for." },
  { name: "role, task", text: "Which reader and which job-to-be-done the guide addresses." },
  { name: "product_version, reviewed_at", text: "The release the steps were tested against and the last QA/editorial date." },
  { name: "status", text: "Approved, expired or withdrawn — a card is removed, never shown broken." },
];

export function GuideCardSchema() {
  return (
    <section className={`bg-white ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[740px]">
          <SectionTitle>The guide index card, and why it is empty today.</SectionTitle>
          <Lead className="mt-3.5">
            Every card would carry the same typed fields and claim check at render — no disabled promise ever stands in
            for a published guide.
          </Lead>
        </Reveal>

        <div className="mt-9 grid gap-6 lg:grid-cols-[517px_1fr]">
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
              src="/images/product-guides/schema-volleyball-spike-arena.webp"
              alt="A volleyball player in a red kit leaping to spike the ball under arena floodlights"
              sizes="(min-width: 1024px) 738px, 95vw"
              imgClassName="object-[50%_35%]"
              className="h-full min-h-[280px] w-full border border-dashed border-[#24163A]/40"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
