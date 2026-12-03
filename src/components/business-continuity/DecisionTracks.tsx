import { Reveal } from "@/components/ui/Reveal";
import { cream, divider, Label, Lead, line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

const serviceTracks = [
  "Record interruptions, service status and technical response steps with timestamps.",
  "Deliver notifications and preserve queued, delivered, failed and acknowledged states separately.",
  "Provide the written-scope pilot intake and a staffed contact route once approved.",
  "Maintain an evidence register and withdraw a claim the moment it can no longer be supported.",
];

export function DecisionTracks() {
  return (
    <section className={`border-b ${line} bg-white ${divider} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[760px]">
          <SectionTitle>Who decides what?</SectionTitle>
          <Lead className="mt-3.5">
            Two tracks stay distinct on every section of this page: what Zoiko Sports services do, and what
            participating organizations decide. A technology status is never a safe-to-open or safe-to-play ruling.
          </Lead>
        </Reveal>

        <div className="mt-9 grid gap-3 lg:grid-cols-2 lg:gap-0">
          <Reveal delay={0.1} className={`rounded-[14px] border ${line} ${cream} p-6`}>
            <Label>Zoiko Sports services</Label>
            <ul className="mt-3.5 space-y-3.5">
              {serviceTracks.map((item) => (
                <li
                  key={item}
                  className={`border-t ${line} pt-2.5 font-heading text-[14px] font-semibold leading-[1.4] text-[#24163A]`}
                >
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.2} className={`min-h-[260px] overflow-hidden rounded-[14px] border ${line} ${cream}`}>
            <Photo
              src="/images/business-continuity/decisions-tennis-backhand.webp"
              alt="A tennis player preparing a two-handed backhand return on a blue court"
              sizes="(min-width: 1024px) 640px, 95vw"
              imgClassName="object-center"
              className="h-full min-h-[260px] w-full rounded-none"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
