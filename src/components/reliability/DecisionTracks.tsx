import { Reveal } from "@/components/ui/Reveal";
import { cream, divider, Label, Lead, line, sectionPad, SectionTitle, wrap } from "./shared";

const serviceItems = [
  "Record requests, approvals, schedule changes and event-day exceptions with timestamps.",
  "Track notification delivery and keep acknowledgment state distinct from message delivery.",
  "Maintain an evidence-gated claim register and withdraw a statement the moment it can no longer be supported.",
  "Provide the staffed pilot-scoping route for operating-requirement questions.",
];

const orgItems = [
  "Decide venue access, crowd safety and medical response under their own procedures.",
  "Authorize competition schedule changes, postponements and resumptions.",
  "Confirm receipt of coordination updates through their own agreed channels.",
  "Maintain any manual or offline fallback procedure their event requires.",
];

function TrackCard({ label, items, delay = 0 }: { label: string; items: string[]; delay?: number }) {
  return (
    <Reveal delay={delay} className={`flex h-full flex-col rounded-[14px] border ${line} ${cream} p-6`}>
      <Label>{label}</Label>
      <ul className="mt-3.5 space-y-3.5">
        {items.map((item) => (
          <li
            key={item}
            className={`border-t ${line} pt-2.5 font-heading text-[14px] font-semibold leading-[1.4] text-[#24163A]`}
          >
            {item}
          </li>
        ))}
      </ul>
    </Reveal>
  );
}

export function DecisionTracks() {
  return (
    <section className={`border-b ${line} bg-white ${divider} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[780px]">
          <SectionTitle>Who decides what?</SectionTitle>
          <Lead className="mt-3.5">
            Two tracks stay distinct everywhere on this page: what Zoiko Sports services do, and what participating
            organizations decide. A technical record is never a venue-safe or competition-approved ruling.
          </Lead>
        </Reveal>

        <div className="mt-8 grid gap-3 lg:grid-cols-2 lg:gap-0">
          <TrackCard label="Zoiko Sports services" items={serviceItems} delay={0.05} />
          <TrackCard label="Participating organizations" items={orgItems} delay={0.15} />
        </div>
      </div>
    </section>
  );
}
