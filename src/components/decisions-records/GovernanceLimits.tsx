import { Reveal } from "@/components/ui/Reveal";
import { altBg, divider, line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

const cards = [
  {
    title: "Source and correction history",
    text: "Origin, capture time and corrections are kept as attributable events, so earlier context is not lost.",
  },
  {
    title: "Permission boundaries",
    text: "Each organization sees what its role and agreements allow. No one gets unrestricted access to another organization’s records.",
  },
  {
    title: "Retention and export",
    text: "Policy-dependent. Retention, export and deletion are agreed per deployment.",
  },
];

export function GovernanceLimits() {
  return (
    <section className={`${divider} border-b ${line} bg-white ${sectionPad}`}>
      <div className={wrap}>
        <div className="grid gap-5 lg:grid-cols-4 lg:items-start">
          <Reveal className="lg:col-span-3">
            <SectionTitle>Governance, limits and review.</SectionTitle>

            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {cards.map((c) => (
                <div key={c.title} className={`h-full rounded-2xl border ${line} ${altBg} p-[26px]`}>
                  <h3 className="font-heading text-[18px] font-extrabold leading-[1.3] text-[#24163A]">{c.title}</h3>
                  <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#4A4458]">{c.text}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <Photo
              src="/images/decisions-records/governance-javelin-throw.webp"
              alt="An athlete in a blue kit planting cleanly during a javelin throw"
              sizes="(min-width: 1024px) 295px, 95vw"
              imgClassName="object-top"
              className={`aspect-[295/256] w-full border ${line} ${altBg}`}
            />
          </Reveal>
        </div>

        <Reveal delay={0.14}>
          <div className="mt-8 rounded-[14px] bg-[#24163A] px-7 py-6">
            <h3 className="font-heading text-[17px] font-extrabold text-[#FDCF24]">No compliance claim</h3>
            <p className="mt-2 text-[15px] leading-[1.65] text-[#F6F5F0]/92">
              This page does not claim a legal signature system, an immutable ledger, a complete audit record or any
              regulatory certification. Retention, access and export depend on agreed policy and implemented services.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
