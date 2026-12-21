import { Reveal } from "@/components/ui/Reveal";
import { Label, Lead, line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

const fields = [
  { name: "article_id / heading / summary", text: "Stable identifier and the one-line question the reader came for." },
  { name: "evidence_type, author", text: "Original research, analysis, methods note or commentary, and who wrote it." },
  { name: "reviewed_at, market_scope", text: "Last editorial review date and the population or geography actually covered." },
  { name: "status", text: "Published, held or withdrawn — a card is removed, never shown broken." },
];

export function ArticleCardSchema() {
  return (
    <section className={`bg-white ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[740px]">
          <SectionTitle>The article index card, and why it is empty today.</SectionTitle>
          <Lead className="mt-3.5">
            Every card would carry the same typed fields and claim check at render — no disabled promise ever stands in
            for a published, reviewed article.
          </Lead>
        </Reveal>

        <div className="mt-9 grid gap-6 lg:grid-cols-[527px_1fr]">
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
              src="/images/insights-research/schema-tennis-forehand-night-court.webp"
              alt="A tennis player in a white headband and shirt swinging a forehand against a navy court backdrop"
              sizes="(min-width: 1024px) 728px, 95vw"
              imgClassName="object-[50%_35%]"
              className="h-full min-h-[280px] w-full border border-dashed border-[#24163A]/40"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
