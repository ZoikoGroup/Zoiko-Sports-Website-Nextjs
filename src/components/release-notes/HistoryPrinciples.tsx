import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { wrap } from "./shared";

const principles = [
  {
    title: "Deployment ≠ entitlement",
    text: "Shipping to one cohort is never described as available to all.",
  },
  {
    title: "History, not roadmap",
    text: "A planned or staged capability never appears in release history ahead of actual release.",
  },
  {
    title: "Status transport ≠ human acknowledgment",
    text: "Authorized staff retain every competition, venue and safety decision regardless of what a note states.",
  },
  {
    title: "Withdrawal is atomic",
    text: "An invalidated note loses its card, detail page, search entry and cache the same day.",
  },
];

export function HistoryPrinciples() {
  return (
    <section className="bg-[#24163A] text-[#F6F5F0]">
      <div className={`${wrap} py-16 lg:py-[88px]`}>
        <Reveal className="max-w-[780px]">
          <h2 className="text-[clamp(1.8rem,3.2vw,2.25rem)] font-extrabold leading-[1.2] tracking-tight text-[#F6F5F0]">
            A release note records history — it never authorizes a decision.
          </h2>
          <p className="mt-3.5 text-[16px] leading-[1.65] text-[#F6F5F0]/78">
            A note can describe what shipped and to whom. It never substitutes for the authority of the people who
            actually run the event.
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
