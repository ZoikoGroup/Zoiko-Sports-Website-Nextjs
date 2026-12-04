import { Reveal } from "@/components/ui/Reveal";
import { cream, Label, Lead, line, Photo, sectionPad, wrap } from "./shared";

const distinctions = [
  "System Status = live, customer-understandable reporting for verified monitored areas — only once live.",
  "Integrations → API Status is a separate future/gated developer-interface concept, never merged with this page.",
  "Reliability is evidence-bound assurance about practices, not a live status feed.",
  "Business Continuity is separately gated resilience material, reviewed on its own page.",
];

export function PublicationGate() {
  return (
    <section className={`border-b ${line} bg-white ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[760px]">
          <h2 className="text-[clamp(1.75rem,3vw,2rem)] font-extrabold leading-[1.2] tracking-tight text-[#24163A]">
            A publication gate, not a live status page.
          </h2>
          <Lead className="mt-3.5">
            One canonical /status resolver governs header, footer, search and structured data alike — nothing goes
            public until monitoring, staffing and a human publication process are proven, together.
          </Lead>
        </Reveal>

        <div className="mt-9 grid gap-3 lg:grid-cols-2 lg:gap-0">
          <Reveal delay={0.1} className={`rounded-[14px] border ${line} ${cream} p-6`}>
            <Label>Locked distinctions</Label>
            <ul className="mt-3.5 space-y-3.5">
              {distinctions.map((item) => (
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
              src="/images/system-status/gate-tennis-clay-lunge.webp"
              alt="A tennis player lunging wide across a clay court to reach a low shot"
              sizes="(min-width: 1024px) 640px, 95vw"
              imgClassName="object-[50%_67%]"
              className="h-full min-h-[260px] w-full rounded-none"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
