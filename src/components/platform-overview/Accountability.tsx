import { Reveal } from "@/components/ui/Reveal";
import { cream, Label, Lead, line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

const scopes = [
  {
    label: "Organization",
    title: "Each organization sees its own part",
    text: "Leagues, clubs and venues act within their own organization. Nothing implies that everyone can see everything.",
  },
  {
    label: "Role",
    title: "Roles shape what a person can do",
    text: "Who can view, request or approve is set by role, explained in plain language rather than only in a permissions table.",
  },
];

const cardHover = "transition-shadow duration-300 hover:shadow-[0_14px_30px_-20px_rgba(36,22,58,0.35)]";

export function Accountability() {
  return (
    <section className={sectionPad}>
      <div className={wrap}>
        <Reveal className="max-w-[760px]">
          <SectionTitle>Clear accountability across organizations.</SectionTitle>
          <Lead className="mt-5">Access and information rights are scoped by participating organizations and agreements.</Lead>
        </Reveal>

        <div className="mt-9 grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-0">
          {scopes.map((s, i) => (
            <Reveal
              key={s.title}
              delay={i * 0.08}
              className={`h-full rounded-[16px] border ${line} ${cream} p-7 ${cardHover}`}
            >
              <Label className="text-[11.5px]">{s.label}</Label>
              <h3 className="mt-3 font-heading text-[19px] font-bold leading-[1.3] text-[#24163A]">{s.title}</h3>
              <p className="mt-3 text-[14.5px] leading-[1.7] text-[#4A4458]">{s.text}</p>
            </Reveal>
          ))}

          <Reveal delay={0.16} className="md:col-span-2 lg:col-span-1">
            <Photo
              src="/images/platform-overview/accountability-baseball-pitcher-follow-through.webp"
              alt="A baseball pitcher in a grey uniform and cap mid follow-through after releasing a pitch"
              sizes="(min-width: 1024px) 413px, 90vw"
              className={`aspect-[413/185] w-full border ${line} lg:aspect-auto lg:h-full lg:min-h-[185px]`}
            />
          </Reveal>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2 md:gap-0">
          <Reveal className={`h-full rounded-[12px] border ${line} bg-white p-6 ${cardHover}`}>
            <h3 className="font-heading text-[16px] font-bold text-[#24163A]">Approvals and acknowledgments are different</h3>
            <p className="mt-3 text-[14.5px] leading-[1.7] text-[#4A4458]">
              An approval records that an authorized organization accepted a decision. An acknowledgment records that
              someone saw a change. The platform keeps the two apart so neither is mistaken for the other.
            </p>
          </Reveal>
          <Reveal delay={0.1} className={`h-full rounded-[12px] bg-[#24163A] p-6 ${cardHover}`}>
            <h3 className="font-heading text-[16px] font-bold text-[#FDCF24]">Supports decisions; does not replace them</h3>
            <p className="mt-3 text-[14.5px] leading-[1.7] text-[#F6F5F0]/85">
              Zoiko Sports does not override venue safety responsibilities, statutory duties or an organizer’s authority.
              People and organizations remain accountable for the decisions they make.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
