import { Reveal } from "@/components/ui/Reveal";
import { cream, Label, Lead, line, Photo, sectionPad, wrap } from "./shared";

const focus = [
  "Designing the information architecture a future API and webhook reference would need",
  "Separating technical access from organization, event and role authorization",
  "Treating transport delivery, human acknowledgment and decision approval as three distinct layers",
  "Routing every commercial conversation through one shared pilot inquiry",
];

export function PublicationGate() {
  return (
    <section id="publication-gate" className={`scroll-mt-24 bg-white ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[770px]">
          <h2 className="text-[clamp(1.6rem,2.6vw,2rem)] font-bold leading-[1.2] tracking-tight text-ink">
            A publication gate, not a live developer portal.
          </h2>
          <Lead className="mt-4">
            No endpoint catalogue, credential service or request runner exists on this page. Route, menu, footer,
            search, sitemap and structured data share one publication flag — nothing goes public until every section
            below is signed off.
          </Lead>
        </Reveal>

        <div className="mt-8 grid md:grid-cols-2">
          <Reveal className={`${cream} rounded-xl border ${line} px-6 py-6`}>
            <Label>Initial operating focus</Label>
            <ul className="mt-3">
              {focus.map((f) => (
                <li
                  key={f}
                  className={`border-t ${line} py-3.5 text-[14px] font-medium leading-[1.45] text-ink transition-colors duration-300 hover:text-brand-blue`}
                >
                  {f}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1} className="min-h-[260px]">
            <Photo
              src="/images/developer-documentation/proposal-basketball-dribble.webp"
              alt="A basketball player dribbling low across a sunlit indoor court"
              sizes="(min-width: 768px) 620px, 92vw"
              className={`h-full min-h-[260px] w-full border ${line}`}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
