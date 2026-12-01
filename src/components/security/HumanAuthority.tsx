import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { wrap } from "./shared";

const decisions = [
  {
    title: "Venue & safety decisions",
    text: "Authorized venue and safety leads approve access and operational changes — never a software signal alone.",
  },
  {
    title: "Competition decisions",
    text: "Competition and fixture decisions remain with the organizing authority, recorded, never substituted.",
  },
  {
    title: "Recorded, not authorized",
    text: "A notification or acknowledgment is a record of communication, not evidence of approval.",
  },
  {
    title: "Escalation stays named",
    text: "Every exception routes to a named human reviewer, never a silent default.",
  },
];

export function HumanAuthority() {
  return (
    <section className="bg-[#24173f] text-white">
      <div className={`${wrap} py-16 lg:py-24`}>
        <Reveal className="max-w-[780px]">
          <h2 className="max-w-[720px] text-[clamp(1.8rem,3.2vw,2.4rem)] font-bold leading-[1.22] tracking-tight">
            Software records a decision. An authorized person makes it.
          </h2>
          <p className="mt-4 text-[15.5px] leading-[1.7] text-white/70">
            Authorized people and organizations retain authority for venue, safety, medical and competition decisions.
            A record, notification or acknowledgment is never itself an approval to proceed.
          </p>
        </Reveal>

        <RevealGroup className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {decisions.map((d) => (
            <RevealItem key={d.title} className="border-t border-white/15 pt-5">
              <h3 className="font-heading text-[15px] font-semibold">{d.title}</h3>
              <p className="mt-2 text-[13.5px] leading-[1.6] text-white/60">{d.text}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
