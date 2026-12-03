import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { wrap } from "./shared";

const principles = [
  {
    title: "Human authority preserved",
    text: "Venue, safety, medical and competition decisions stay with authorized people and organizations, always.",
  },
  {
    title: "Scope stated, not assumed",
    text: "A published statement would name its covered legal entity, services, markets and period — unknown scope blocks a positive claim.",
  },
  {
    title: "Maker/checker separation",
    text: "A claim author cannot approve their own claim; Legal, Security and Product review distinct dimensions.",
  },
  {
    title: "Fail closed",
    text: "Expired evidence, a disputed issuer or a missing approval removes the statement rather than defaulting to a positive display.",
  },
];

export function NotClearance() {
  return (
    <section className="bg-[#24173f] text-white">
      <div className={`${wrap} py-16 lg:py-24`}>
        <Reveal className="max-w-[800px]">
          <h2 className="max-w-[700px] text-[clamp(1.8rem,3.2vw,2.4rem)] font-bold leading-[1.22] tracking-tight">
            A compliance statement is not a safety or legal clearance.
          </h2>
          <p className="mt-4 text-[15.5px] leading-[1.7] text-white/70">
            Authorized people and organizations retain authority for venue, safety, medical and competition decisions.
            Published compliance information never substitutes for their judgment, and never substitutes for your own
            legal or contractual review.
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
