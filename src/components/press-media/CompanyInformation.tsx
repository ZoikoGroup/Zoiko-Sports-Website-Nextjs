import { Reveal } from "@/components/ui/Reveal";
import { cream, Lead, line, sectionPad, SectionTitle, wrap } from "./shared";

const facts = [
  { q: "What is the company called?", a: "Zoiko Sports is the public-facing masterbrand." },
  { q: "Who owns and operates Zoiko Sports?", a: "Zoiko Tech Inc., a Zoiko Group company." },
  { q: "Where is Zoiko Sports headquartered?", a: "Sacramento, California, United States." },
  { q: "Where is the European headquarters?", a: "London, United Kingdom." },
  {
    q: "What category is Zoiko Sports in?",
    a: "Global sports technology, with an initial focus on sports operations software.",
  },
];

export function CompanyInformation() {
  return (
    <section className={`border-b ${line} bg-white ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[720px]">
          <SectionTitle>Company information</SectionTitle>
          <Lead className="mt-3 text-[15px]">
            Our initial focus is helping organizations coordinate competition and venue operations. This describes
            intended positioning; individual product capabilities require evidence of release.
          </Lead>
        </Reveal>

        <Reveal delay={0.1}>
          <dl className={`mt-8 overflow-hidden rounded-xl border ${line} ${cream}`}>
            {facts.map((f, i) => (
              <div
                key={f.q}
                className={`grid gap-1.5 px-6 py-4 transition-colors duration-200 hover:bg-white md:grid-cols-[400px_1fr] md:gap-6 ${
                  i > 0 ? "border-t border-[#E6E2D8]" : ""
                }`}
              >
                <dt className="text-[12.5px] text-[#9C96A8]">{f.q}</dt>
                <dd className="font-heading text-[14px] font-semibold text-[#24163A]">{f.a}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
