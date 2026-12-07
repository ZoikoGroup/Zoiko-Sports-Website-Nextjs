import { Reveal } from "@/components/ui/Reveal";
import { cream, Label, Lead, line, Photo, sectionPad, wrap } from "./shared";

const inScope = [
  "How leagues, clubs and venues might find approved public guidance by task rather than content format.",
  "The draft, review, rights and withdrawal process every resource must pass before listing.",
  "Which content types exist in the Resources menu, and the independent evidence gate each one requires.",
  "Where this page ends and Product Guides, Insights, Customer Stories, Release Notes and FAQs begin.",
];

export function PageScope() {
  return (
    <section className={`border-b ${line} bg-white ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[790px]">
          <h2 className="text-[clamp(1.75rem,3vw,2rem)] font-extrabold leading-[1.2] tracking-tight text-[#24163A]">
            What this page explains, and what it does not.
          </h2>
          <Lead className="mt-3.5">
            The Resource Center is treated as an evidence-gated publication register, not a content inventory promise.
            Every listed resource would carry a scoped owner, review date and rights record — and anything not yet
            evidenced stays off the page rather than being implied.
          </Lead>
        </Reveal>

        <div className="mt-9 grid gap-3 lg:grid-cols-2 lg:gap-3">
          <Reveal delay={0.1} className={`rounded-[14px] border ${line} ${cream} p-6`}>
            <Label>In scope today</Label>
            <ul className="mt-3.5 space-y-3.5">
              {inScope.map((item) => (
                <li
                  key={item}
                  className={`border-t ${line} pt-2.5 font-heading text-[14px] font-semibold leading-[1.4] text-[#24163A]`}
                >
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.2} className={`min-h-[260px] overflow-hidden rounded-[14px] border ${line} bg-white`}>
            <Photo
              src="/images/resources/scope-tennis-forehand-blue-court.webp"
              alt="A tennis player in a white visor and dress stretching into a forehand on a blue hard court"
              sizes="(min-width: 1024px) 654px, 95vw"
              imgClassName="object-[50%_30%]"
              className="h-full min-h-[260px] w-full rounded-none"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
