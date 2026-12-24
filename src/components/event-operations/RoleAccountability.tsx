import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { divider, Lead, line, sectionPad, SectionTitle, wrap } from "./shared";

const roles = [
  {
    eyebrow: "VENUE OPERATIONS",
    title: "Site issues and their consequences",
    text: "Owns exceptions about the venue, such as equipment and entry, and keeps the impact open until it is resolved.",
  },
  {
    eyebrow: "COMPETITION DIRECTOR",
    title: "Sporting decisions about the event",
    text: "Reviews requested changes such as a delay and records the reason with the previous and new time.",
  },
  {
    eyebrow: "RECIPIENTS",
    title: "Their own acknowledgment",
    text: "Officials, clubs and stewarding each confirm for themselves. Nobody acknowledges on someone else’s behalf.",
  },
];

export function RoleAccountability() {
  return (
    <section className={`border-b ${line} bg-white ${divider} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[780px]">
          <SectionTitle>Who is accountable for what.</SectionTitle>
          <Lead className="mt-3.5">
            Responsibility follows the role. Access is limited by organization and event, and no role gets everyone’s
            private information.
          </Lead>
        </Reveal>

        <RevealGroup className="mt-7 grid gap-2.5 lg:grid-cols-3">
          {roles.map((r) => (
            <RevealItem key={r.eyebrow} className={`flex h-full flex-col rounded-2xl border ${line} bg-[#F6F5F0] p-[26.8px]`}>
              <p className="text-[12px] font-extrabold uppercase tracking-[0.083em] text-[#4A3A66]">{r.eyebrow}</p>
              <h3 className="mt-2 font-heading text-[19px] font-extrabold leading-[1.3] text-[#24163A]">{r.title}</h3>
              <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#4A4458]">{r.text}</p>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal delay={0.1} className="mt-6 rounded-[14px] bg-[#24163A] px-7 py-6">
          <h3 className="font-heading text-[17px] font-extrabold text-[#FDCF24]">Authority stays with people</h3>
          <p className="mt-1.5 text-[15px] leading-[1.65] text-[#F6F5F0]/92">
            Zoiko Sports does not transfer statutory, venue-safety or sporting decision authority. It helps the right
            people see, record and communicate their own decisions.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
