import { Reveal } from "@/components/ui/Reveal";
import { altBg, Label, line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

const locations = [
  { kicker: "US headquarters", place: "Sacramento, California, United States" },
  { kicker: "European headquarters", place: "London, United Kingdom" },
];

export function BoardAndLocations() {
  return (
    <section className={`border-b ${line} ${altBg} ${sectionPad}`}>
      <div className={`${wrap} grid items-center gap-10 md:grid-cols-2 lg:grid-cols-[1fr_1fr_378px] lg:gap-8`}>
        <Reveal>
          <SectionTitle className="!text-[clamp(1.5rem,2.4vw,1.75rem)]">Board and governing bodies</SectionTitle>
          <p className="mt-4 text-[14px] leading-[1.7] text-[#4A4458]">
            No statutory board, audit committee or similar governing body is described on this page. A board or
            committee section is shown only once its existence, composition and publishing authority are documented
            and Legal-approved — otherwise it is withheld rather than implied.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <SectionTitle className="!text-[clamp(1.5rem,2.4vw,1.75rem)]">Corporate locations</SectionTitle>
          <ul className="mt-4 space-y-2">
            {locations.map((l) => (
              <li key={l.kicker} className={`rounded-lg border ${line} bg-white px-5 py-3.5`}>
                <Label className="text-[10.5px]">{l.kicker}</Label>
                <p className="mt-1 font-heading text-[14px] font-semibold text-[#24163A]">{l.place}</p>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-[12.5px] leading-[1.6] text-[#9C96A8]">
            City-level facts only; no registered or contracting office address is implied.
          </p>
        </Reveal>

        <Reveal delay={0.2} className="mx-auto w-full max-w-[378px] md:col-span-2 lg:col-span-1">
          <Photo
            src="/images/leadership-governance/locations-baseball-runner-base-steal.webp"
            alt="A baseball player in a black helmet and red batting gloves sprinting off base on a green field"
            sizes="378px"
            className="aspect-[378/253] w-full rounded-[10px]"
          />
        </Reveal>
      </div>
    </section>
  );
}
