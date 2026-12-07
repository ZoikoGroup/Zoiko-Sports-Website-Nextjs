import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { altBg, Lead, line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

// NOTE: the heading says "Eight audiences" but the design shows four cards — built as shown.
const left = [
  {
    title: "Competition director",
    text: "Understand evidence about recurring schedule and venue-handoff problems, and its scope, before applying it.",
  },
  {
    title: "Editorial & research owner",
    text: "Publish only complete, rights-cleared, reviewed analysis; correct or withdraw misleading findings.",
  },
];

const right = [
  {
    title: "Procurement & risk reviewer",
    text: "Trace every public quantitative claim to its method, jurisdiction, date, sample and permission to cite.",
  },
  {
    title: "Privacy / correction contact",
    text: "Reach a monitored route that never requests athlete, medical, incident or private event data.",
  },
];

function Card({ title, text }: { title: string; text: string }) {
  return (
    <RevealItem
      className={`h-full rounded-[14px] border ${line} bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-24px_rgba(29,20,51,0.35)]`}
    >
      <h3 className="font-heading text-[16px] font-bold text-[#24163A]">{title}</h3>
      <p className="mt-2.5 text-[14px] leading-[1.6] text-ink-muted">{text}</p>
    </RevealItem>
  );
}

export function Audiences() {
  return (
    <section className={`${altBg} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[740px]">
          <SectionTitle>Eight audiences this destination is built around.</SectionTitle>
          <Lead className="mt-3.5">
            Each reader needs a different boundary made explicit — never the same generic disclaimer repeated once for
            everyone.
          </Lead>
        </Reveal>

        <RevealGroup className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-[302px_1fr_302px]">
          <div className="grid gap-6">
            {left.map((c) => (
              <Card key={c.title} {...c} />
            ))}
          </div>

          <Photo
            src="/images/insights-research/audiences-javelin-stadium-throw.webp"
            alt="A javelin thrower in a navy kit at full stretch releasing the javelin in an Olympic stadium"
            sizes="(min-width: 1024px) 630px, 95vw"
            imgClassName="object-[50%_35%]"
            className={`order-last min-h-[300px] w-full border ${line} sm:col-span-2 lg:order-none lg:col-span-1`}
          />

          <div className="grid gap-6">
            {right.map((c) => (
              <Card key={c.title} {...c} />
            ))}
          </div>
        </RevealGroup>
      </div>
    </section>
  );
}
