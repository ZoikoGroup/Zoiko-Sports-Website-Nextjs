import { Reveal } from "@/components/ui/Reveal";
import { cream, Label, Lead, line, Photo, sectionPad, wrap } from "./shared";

const focus = [
  "Designing a conservative, unknown-first status model before any monitoring exists",
  "Separating technical delivery, human acknowledgment and an authorized decision as distinct facts",
  "Keeping API Status structurally independent from the Trust/Support System Status utility",
  "Defining incident, maintenance and freshness states that fail safely instead of defaulting to healthy",
];

export function PublicationGate() {
  return (
    <section id="publication-gate" className={`scroll-mt-24 bg-white ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[770px]">
          <h2 className="text-[clamp(1.6rem,2.6vw,2rem)] font-bold leading-[1.2] tracking-tight text-ink">
            A publication gate, not a live status page.
          </h2>
          <Lead className="mt-4">
            No endpoint monitor, incident feed or uptime history exists behind this page. Route, navigation, footer,
            search, sitemap and structured data all read one publication flag — nothing goes public until every section
            below is signed off by a named owner.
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

          <Reveal delay={0.1} className="min-h-[280px]">
            <Photo
              src="/images/api-status/gate-cliff-climber.webp"
              alt="A climber reaching for a hold on a limestone cliff high above a coastal harbour"
              sizes="(min-width: 768px) 620px, 92vw"
              className={`h-full min-h-[280px] w-full border ${line}`}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
