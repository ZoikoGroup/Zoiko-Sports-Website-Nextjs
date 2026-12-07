import { Reveal } from "@/components/ui/Reveal";
import { cream, Label, Lead, line, Photo, sectionPad, wrap } from "./shared";

const inScope = [
  "How organizers, venue operators and clubs would find sourced analysis of their own coordination questions.",
  "The byline, methodology, review and revision evidence every article must carry before it can publish.",
  "The boundary between observed evidence, editorial interpretation and forward-looking hypothesis.",
  "Where this destination ends and Resource Center, Product Guides, FAQs and the pilot intake begin.",
];

export function PageScope() {
  return (
    <section className={`border-b ${line} bg-white ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[760px]">
          <h2 className="text-[clamp(1.75rem,3vw,2rem)] font-extrabold leading-[1.2] tracking-tight text-[#24163A]">
            A conditional destination, not a live research hub.
          </h2>
          <Lead className="mt-3.5">
            Route, navigation, footer, search and sitemap share one publication flag. Every article is tied to a named
            author, a reviewed methodology, cleared rights and an editorial owner before it is ever listed.
          </Lead>
        </Reveal>

        <div className="mt-9 grid gap-3 lg:grid-cols-[1fr_635px]">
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
              src="/images/insights-research/scope-javelin-thrower-release.webp"
              alt="A javelin thrower in an orange top drawing the javelin back to release at an outdoor meet"
              sizes="(min-width: 1024px) 635px, 95vw"
              imgClassName="object-[50%_30%]"
              className="h-full min-h-[260px] w-full rounded-none"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
