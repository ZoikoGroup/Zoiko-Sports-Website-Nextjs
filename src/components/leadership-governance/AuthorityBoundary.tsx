import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { wrap } from "./shared";

const authorities = [
  {
    title: "Corporate oversight",
    text: "Company-level direction, policy and accountability for Zoiko Tech Inc. as the operator of Zoiko Sports.",
  },
  {
    title: "Event operator authority",
    text: "Competition, venue, medical and safety decisions, which remain with each event’s own authorized personnel.",
  },
];

export function AuthorityBoundary() {
  return (
    <section className="relative isolate overflow-hidden bg-[#24163A] py-14 text-[#F6F5F0] lg:py-20">
      <div className={wrap}>
        <Reveal>
          <h2 className="text-[clamp(1.6rem,2.8vw,2rem)] font-extrabold leading-[1.25] tracking-tight text-[#F6F5F0]">
            Corporate governance versus event-day authority
          </h2>
        </Reveal>

        <RevealGroup className="mt-9 grid gap-8 px-0 md:grid-cols-2 md:gap-12 md:px-6">
          {authorities.map((a) => (
            <RevealItem key={a.title}>
              <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#FDCF24]">{a.title}</p>
              <p className="mt-3 max-w-[560px] text-[14px] leading-[1.65] text-[#F6F5F0]/72">{a.text}</p>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal delay={0.1} className="mt-9 rounded-xl border border-white/12 bg-white/[0.06] px-6 py-4">
          <p className="text-[13px] leading-[1.65] text-[#F6F5F0]/70">
            Corporate governance of Zoiko Tech Inc. does not transfer or substitute for real-world operational decision
            authority at any specific event.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
