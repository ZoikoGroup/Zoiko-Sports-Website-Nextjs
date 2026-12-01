import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { wrap } from "./shared";

const principles = [
  {
    title: "Scoped by design",
    text: "Sharing is scoped to organization, role and event responsibility — never a blanket account-wide view.",
  },
  {
    title: "Recorded responsibility",
    text: "Where a workflow supports it, the acting person, organization and time are preserved alongside a decision.",
  },
  {
    title: "Human authority preserved",
    text: "Venue, safety, medical and competition decisions stay with authorized people and organizations, always.",
  },
  {
    title: "Evidence before assertion",
    text: "A capability is described publicly only after it is built, reviewed and owned — never in advance of it.",
  },
];

export function AccessPrinciples() {
  return (
    <section className="bg-[#24173f] text-white">
      <div className={`${wrap} py-16 lg:py-24`}>
        <Reveal className="max-w-[820px]">
          <h2 className="text-[clamp(1.8rem,3.2vw,2.4rem)] font-bold leading-[1.22] tracking-tight">
            Access follows organization, role and event — never the platform alone.
          </h2>
          <p className="mt-4 text-[15.5px] leading-[1.7] text-white/70">
            Authorized people and organizations retain authority for venue, safety, medical and competition
            decisions. A software signal is a record and a notification — never an approval to proceed.
          </p>
        </Reveal>

        <RevealGroup className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
          {principles.map((p) => (
            <RevealItem key={p.title} className="border-t border-white/15 pt-5">
              <h3 className="font-heading text-[14.5px] font-semibold">{p.title}</h3>
              <p className="mt-2 text-[13px] leading-[1.6] text-white/60">{p.text}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
