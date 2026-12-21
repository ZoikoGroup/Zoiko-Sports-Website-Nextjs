import { Reveal } from "@/components/ui/Reveal";
import { cream, Label, Lead, line, Photo, sectionPad, wrap } from "./shared";

const inScope = [
  "How organizers, venue operators, clubs and prospective attendees would find an applicable session once one exists.",
  "The verified title, host, timing, agenda, eligibility and accessibility evidence every event must carry before listing.",
  "The difference between a sent invitation, a submitted RSVP, an accepted registration and confirmed attendance.",
  "Where this destination ends and Resource Center, Insights & Research, FAQs and the pilot intake begin.",
];

export function PageScope() {
  return (
    <section className={`border-b ${line} bg-white ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[760px]">
          <h2 className="text-[clamp(1.75rem,3vw,2rem)] font-extrabold leading-[1.2] tracking-tight text-[#24163A]">
            A conditional destination, not a live events hub.
          </h2>
          <Lead className="mt-3.5">
            Prepared for a demonstrably active, staffed and approved program only. The initial source does not
            establish one. Route, navigation, footer, search and sitemap share one publication flag, re-checked for
            every session before it can appear.
          </Lead>
        </Reveal>

        <div className="mt-9 grid gap-3 lg:grid-cols-[1fr_615px]">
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
              src="/images/events-webinars/scope-pitcher-windup-glove.webp"
              alt="A baseball pitcher in a grey long-sleeve top coiled in his wind-up, ball in hand and glove raised"
              sizes="(min-width: 1024px) 615px, 95vw"
              imgClassName="object-[50%_35%]"
              className="h-full min-h-[260px] w-full rounded-none"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
