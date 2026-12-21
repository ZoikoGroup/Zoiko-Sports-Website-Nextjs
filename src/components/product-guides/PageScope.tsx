import { Reveal } from "@/components/ui/Reveal";
import { cream, Label, Lead, line, Photo, sectionPad, wrap } from "./shared";

const inScope = [
  "How organizers, venue operators and clubs would find release-matched guidance for their own role.",
  "The prerequisite, version and “last reviewed” evidence every guide must carry before it can publish.",
  "The boundary between an observed product result and an authorized real-world sporting or safety decision.",
  "Where this destination ends and Resource Center, Insights, FAQs and Developer Documentation begin.",
];

export function PageScope() {
  return (
    <section className={`border-b ${line} bg-white ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[760px]">
          <h2 className="text-[clamp(1.75rem,3vw,2rem)] font-extrabold leading-[1.2] tracking-tight text-[#24163A]">
            A conditional destination, not a live guide library.
          </h2>
          <Lead className="mt-3.5">
            Route, navigation, footer, search and sitemap share one publication flag. Every guide is tied to a distinct
            capability, release, role, event context, review date and owner before it is ever listed.
          </Lead>
        </Reveal>

        <div className="mt-9 grid gap-3 lg:grid-cols-2">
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
              src="/images/product-guides/scope-tennis-headband-lunge.webp"
              alt="A tennis player in a white headband lunging low for a ball in front of a packed crowd"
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
