import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { cream, Label, Lead, line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

const entities = [
  {
    kicker: "Public brand",
    title: "Zoiko Sports",
    text: "The public-facing masterbrand for the sports operations platform described on this site.",
  },
  {
    kicker: "Operating company",
    title: "Zoiko Tech Inc.",
    text: "The company that owns and operates Zoiko Sports.",
  },
];

export function Responsibility() {
  return (
    <section className={`border-b ${line} bg-white ${sectionPad}`}>
      <div className={wrap}>
        <div className="grid items-stretch gap-10 lg:grid-cols-[1fr_404px] lg:gap-2">
          <div>
            <Reveal className="max-w-[620px]">
              <SectionTitle>Who is responsible for Zoiko Sports</SectionTitle>
              <Lead className="mt-4 text-[15px]">
                Brand, operating company and parent group are distinct. None automatically implies management authority
                over the others.
              </Lead>
            </Reveal>

            <RevealGroup className="mt-8 grid gap-2 sm:grid-cols-2">
              {entities.map((e) => (
                <RevealItem
                  key={e.title}
                  className={`rounded-xl border ${line} bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_36px_-24px_rgba(36,22,58,0.4)]`}
                >
                  <Label className="text-[10.5px]">{e.kicker}</Label>
                  <h3 className="mt-2 font-heading text-[16px] font-bold text-[#24163A]">{e.title}</h3>
                  <p className="mt-2.5 max-w-[300px] text-[13.5px] leading-[1.6] text-ink-muted">{e.text}</p>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>

          <Reveal delay={0.15} className="mx-auto w-full max-w-[406px] lg:max-w-none">
            <Photo
              src="/images/leadership-governance/responsibility-sprinter-crouch-track.webp"
              alt="A sprinter in white compression kit crouched on a red running track"
              sizes="(min-width: 1024px) 404px, 95vw"
              className="aspect-[406/294] w-full rounded-[10px] lg:aspect-auto lg:h-full"
            />
          </Reveal>
        </div>

        <Reveal delay={0.1} className={`mt-4 rounded-lg border ${line} ${cream} px-5 py-3.5`}>
          <p className="text-[13px] leading-[1.6] text-[#4A4458]">
            A Zoiko Group relationship does not mean Group officers hold a role at Zoiko Tech Inc. without separate,
            entity-specific evidence.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
