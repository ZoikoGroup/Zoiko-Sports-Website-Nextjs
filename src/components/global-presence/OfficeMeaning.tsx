import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { altBg, line, sectionPad, SectionTitle, wrap } from "./shared";

const columns = [
  {
    title: "What this page establishes",
    text: "The city where Zoiko Sports is headquartered, the city of its European headquarters, and the operating entity behind the brand.",
  },
  {
    title: "What requires separate approval",
    text: "Country-by-country service availability, a registered or contracting address, local support or staffing, data residency, and any public visiting arrangement.",
  },
];

export function OfficeMeaning() {
  return (
    <section className={`border-b ${line} ${altBg} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[780px]">
          <SectionTitle className="!text-[clamp(1.5rem,2.4vw,1.75rem)]">
            What an office location does — and does not — mean
          </SectionTitle>
          <p className="mt-4 text-[14.5px] leading-[1.7] text-[#4A4458]">
            Corporate office facts are not a substitute for market, legal or operational evidence. The distinctions
            below set an honest boundary rather than implying more than the offices above establish.
          </p>
        </Reveal>

        <RevealGroup className="mt-7 grid gap-3 md:grid-cols-2">
          {columns.map((c) => (
            <RevealItem
              key={c.title}
              className={`h-full rounded-xl border ${line} bg-white px-6 py-5 transition-shadow duration-300 hover:shadow-[0_14px_30px_-20px_rgba(36,22,58,0.35)]`}
            >
              <h3 className="font-heading text-[14px] font-bold text-[#24163A]">{c.title}</h3>
              <p className="mt-2 text-[13px] leading-[1.6] text-ink-muted">{c.text}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
