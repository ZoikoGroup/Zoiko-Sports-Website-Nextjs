import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { wrap } from "./shared";

const principles = [
  {
    title: "Human authority preserved",
    text: "Venue, medical, safety and competition decisions stay with authorized people and organizations, always.",
  },
  {
    title: "Technical ≠ operational",
    text: "A technically restored service and a resumed, safe operating environment are reported as two separate facts.",
  },
  {
    title: "Delivered ≠ acknowledged",
    text: "A sent notification is not counted as read or acted on until a human acknowledgment is recorded.",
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
            A restored technical service is not a venue or competition decision.
          </h2>
          <p className="mt-3.5 text-[16px] leading-[1.65] text-[#F6F5F0]/78">
            Technical recovery, delivered notifications and service status are records — never an automatic
            authorization to reopen a venue, resume competition or stand down a safety response. Authorized people
            retain that authority at all times.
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
