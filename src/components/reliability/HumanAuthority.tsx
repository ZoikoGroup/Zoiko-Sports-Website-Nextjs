import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { wrap } from "./shared";

const principles = [
  {
    title: "Human authority preserved",
    text: "Venue, medical, safety and competition decisions stay with authorized people and organizations, always.",
  },
  {
    title: "Delivered ≠ acknowledged",
    text: "A sent notification is not counted as read or acted on until a human acknowledgment is recorded.",
  },
  {
    title: "Unknown is never healthy",
    text: "Missing, stale or unauthenticated evidence renders as Unknown — never coerced to a green default.",
  },
  {
    title: "Evidence expires",
    text: "A claim without a current owner and review date is withdrawn, not left showing a stale result.",
  },
];

export function HumanAuthority() {
  return (
    <section className="bg-[#24163A] text-[#F6F5F0]">
      <div className={`${wrap} py-16 lg:py-[88px]`}>
        <Reveal className="max-w-[760px]">
          <h2 className="text-[clamp(1.8rem,3.2vw,2.25rem)] font-extrabold leading-[1.2] tracking-tight text-[#F6F5F0]">
            A technical record is never a venue or competition decision.
          </h2>
          <p className="mt-3.5 text-[16px] leading-[1.65] text-[#F6F5F0]/78">
            Operating status, delivered notifications and reviewed evidence are records — never an automatic
            authorization to open a venue, start a competition or confirm safety or medical readiness. Authorized
            people retain that authority at all times.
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
