import { Reveal } from "@/components/ui/Reveal";
import { cream, Label, Lead, line, sectionPad, SectionTitle, wrap } from "./shared";

const roles = [
  {
    label: "Organizer",
    title: "Competition timing",
    text: "Holds fixture timing authority. Zoiko Sports gains no rule-making or approval power from this.",
  },
  {
    label: "Venue",
    title: "Local readiness",
    text: "Responsible for site conditions, local procedures and its own checks.",
  },
  {
    label: "Clubs",
    title: "Participant preparation",
    text: "Responsible for travel and arrival. Acknowledging an instruction is not proof of attendance or safety clearance.",
  },
  {
    label: "Service provider",
    title: "Assigned work",
    text: "Responsible for the specific work it is assigned, and visible only as far as that work requires.",
  },
];

export function Responsibilities() {
  return (
    <section className={sectionPad}>
      <div className={wrap}>
        <Reveal className="max-w-[790px]">
          <SectionTitle>Who is responsible for what.</SectionTitle>
          <Lead className="mt-5">
            Roles describe responsibility, not unlimited visibility. No role can see every other organization’s private
            tasks, and no role gains legal authority from the platform.
          </Lead>
        </Reveal>

        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
          {roles.map((r, i) => (
            <Reveal
              key={r.title}
              delay={i * 0.08}
              className={`h-full rounded-[16px] border ${line} ${cream} p-7 transition-shadow duration-300 hover:shadow-[0_14px_30px_-20px_rgba(36,22,58,0.35)]`}
            >
              <Label className="text-[11.5px]">{r.label}</Label>
              <h3 className="mt-3 font-heading text-[18px] font-bold text-[#24163A]">{r.title}</h3>
              <p className="mt-3 text-[14.5px] leading-[1.6] text-[#4A4458]">{r.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
