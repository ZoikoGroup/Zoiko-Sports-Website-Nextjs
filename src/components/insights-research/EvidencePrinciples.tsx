import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { wrap } from "./shared";

const principles = [
  {
    title: "Published only with evidence",
    text: "An article appears publicly only once its sources, method and rights are matched to current, reviewed evidence.",
  },
  {
    title: "Evidence ≠ interpretation",
    text: "Observed findings, editorial judgment and forward-looking hypotheses are always labeled and separated, never blended.",
  },
  {
    title: "Correction is atomic",
    text: "An invalidated claim loses public access, cache entries, search and related links the same day — never left stale.",
  },
  {
    title: "One shared commercial path",
    text: "Articles link to the existing Scope a Pilot intake only; no second inquiry form is ever added.",
  },
];

export function EvidencePrinciples() {
  return (
    <section className="bg-[#24163A] text-[#F6F5F0]">
      <div className={`${wrap} py-16 lg:py-[88px]`}>
        <Reveal className="max-w-[780px]">
          <h2 className="text-[clamp(1.8rem,3.2vw,2.25rem)] font-extrabold leading-[1.2] tracking-tight text-[#F6F5F0]">
            Evidence informs. People decide.
          </h2>
          <p className="mt-3.5 text-[16px] leading-[1.65] text-[#F6F5F0]/78">
            Articles can describe observed evidence, editorial interpretation and hypotheses. Venue, safety and
            competition decisions remain with the authorized people who run the event — always.
          </p>
        </Reveal>

        <RevealGroup className="mt-9 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {principles.map((p) => (
            <RevealItem key={p.title} className="border-t border-white/18 pt-[18px]">
              <h3 className="font-heading text-[15px] font-bold text-[#F6F5F0]">{p.title}</h3>
              <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#F6F5F0]/68">{p.text}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
