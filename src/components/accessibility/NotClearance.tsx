import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { wrap } from "./shared";

const principles = [
  {
    title: "Human authority preserved",
    text: "Venue, safety, medical and competition decisions stay with authorized people and organizations, always.",
  },
  {
    title: "Scope stated, not assumed",
    text: "A published statement names its covered surfaces and dates — unknown scope blocks a positive claim.",
  },
  {
    title: "Evidence expires",
    text: "A statement without a current owner and review date is withdrawn, not left showing a stale result.",
  },
  {
    title: "Fail closed",
    text: "Expired evidence or a missing approval removes the claim rather than defaulting to a positive display.",
  },
];

export function NotClearance() {
  return (
    <section className="bg-[#24173f] text-white">
      <div className={`${wrap} py-16 lg:py-24`}>
        <Reveal className="max-w-[800px]">
          <h2 className="max-w-[740px] text-[clamp(1.8rem,3.2vw,2.4rem)] font-bold leading-[1.22] tracking-tight">
            An accessibility statement is not a safety or legal clearance.
          </h2>
          <p className="mt-4 text-[15.5px] leading-[1.7] text-white/70">
            Accessibility feedback helps us improve usability. It does not replace authorized venue, safety, medical or
            competition procedures, and it is not an emergency reporting service — authorized people retain that
            authority at all times.
          </p>
        </Reveal>

        <RevealGroup className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {principles.map((p) => (
            <RevealItem
              key={p.title}
              className="h-full border-t border-white/15 pt-6 transition-colors duration-300 hover:border-brand-yellow"
            >
              <h3 className="font-heading text-[15px] font-semibold">{p.title}</h3>
              <p className="mt-2 text-[13px] leading-[1.6] text-white/60">{p.text}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
