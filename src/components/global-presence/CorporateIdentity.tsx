import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { wrap } from "./shared";

const entities = [
  { kicker: "Public brand", name: "Zoiko Sports", text: "The public-facing masterbrand described on this site." },
  { kicker: "Operating company", name: "Zoiko Tech Inc.", text: "The company that owns and operates Zoiko Sports." },
  {
    kicker: "Parent group",
    name: "Zoiko Group",
    text: "The group Zoiko Tech Inc. belongs to. A group relationship only — not a registered-office or branch claim.",
  },
];

export function CorporateIdentity() {
  return (
    <section className="relative isolate overflow-hidden bg-[#24163A] py-14 text-[#F6F5F0] lg:py-20">
      <div className={wrap}>
        <Reveal>
          <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#FDCF24]">Corporate identity</p>
          <h2 className="mt-2.5 text-[clamp(1.6rem,2.8vw,2rem)] font-extrabold leading-[1.25] tracking-tight text-[#F6F5F0]">
            Brand, operator and parent group
          </h2>
        </Reveal>

        <RevealGroup className="mt-9 grid gap-8 px-0 md:grid-cols-3 md:gap-12 md:px-6">
          {entities.map((e) => (
            <RevealItem key={e.kicker}>
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#FDCF24]">{e.kicker}</p>
              <h3 className="mt-1.5 font-heading text-[16px] font-bold text-[#F6F5F0]">{e.name}</h3>
              <p className="mt-2 max-w-[380px] text-[13.5px] leading-[1.65] text-[#F6F5F0]/72">{e.text}</p>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal delay={0.1} className="mt-9 rounded-xl border border-white/12 bg-white/[0.06] px-6 py-4">
          <p className="text-[13px] leading-[1.65] text-[#F6F5F0]/70">
            An office location does not by itself establish a registered office, branch or local contracting entity.
            Registered-office and legal-entity designations are confirmed separately by Legal.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
