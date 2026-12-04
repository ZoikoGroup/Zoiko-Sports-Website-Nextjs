import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { altBg, Lead, line, Photo, sectionPad, SectionTitle, StatusPill, wrap } from "./shared";

const dependencies = [
  {
    title: "Human dependency",
    text: "People must review and act on records and notifications for coordination to function.",
    owner: "AUTHORIZED EVENT/VENUE STAFF",
    note: "Not a substitute for on-site judgment or safety protocol.",
  },
  {
    title: "Connectivity dependency",
    text: "Coordination features assume a working connection at the point of use.",
    owner: "VENUE NETWORK & DEVICE OPERATORS",
    note: "No offline or automatic-sync guarantee until independently tested and evidenced.",
  },
  {
    title: "System dependency",
    text: "Scheduling, approvals and records depend on the deployed service remaining reachable.",
    owner: "ZOIKO SPORTS ENGINEERING",
    note: "No uptime percentage or recovery-time claim is published.",
  },
];

export function OperatingDependencies() {
  return (
    <section className={`${altBg} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[780px]">
          <SectionTitle>Operating dependencies, named plainly.</SectionTitle>
          <Lead className="mt-3.5">
            Coordination work depends on people, connectivity, the deployed system and — where scoped — a named vendor.
            No infrastructure topology, address or vendor name is published without Security review.
          </Lead>
        </Reveal>

        <div className="mt-8 grid lg:grid-cols-[1fr_320px]">
          <RevealGroup className="grid sm:grid-cols-3">
            {dependencies.map((d) => (
              <RevealItem
                key={d.title}
                className={`flex h-full flex-col justify-between border ${line} border-t-[2.4px] border-t-[#24163A] bg-white px-5 py-6 transition-colors duration-300 hover:bg-[#FAF9F5]`}
              >
                <div>
                  <h3 className="font-heading text-[15px] font-extrabold text-[#24163A]">{d.title}</h3>
                  <p className="mt-2 text-[13px] leading-[1.5] text-ink-muted">{d.text}</p>
                </div>
                <div className="mt-4 space-y-2.5">
                  <StatusPill className="text-left leading-[1.35]">{d.owner}</StatusPill>
                  <p className="border-t border-[#ECE8E0] pt-2 text-[12px] italic leading-[1.5] text-[#9C96A8]">
                    {d.note}
                  </p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>

          <Reveal delay={0.15} className={`min-h-[220px] border ${line} border-t-[2.4px] border-t-[#24163A] bg-white`}>
            <Photo
              src="/images/reliability/dependencies-f1-driver-step.webp"
              alt="A Formula 1 driver in a blue and yellow suit stepping onto the nose of a race car"
              sizes="(min-width: 1024px) 320px, 95vw"
              imgClassName="object-[50%_25%]"
              className="h-full min-h-[220px] w-full rounded-none"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
