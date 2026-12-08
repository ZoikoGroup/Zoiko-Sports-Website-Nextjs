import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { wrap } from "./shared";

const principles = [
  {
    title: "Rights ≠ participation",
    text: "Taking part in a pilot does not by itself permit publishing a claim about it.",
  },
  {
    title: "No fabricated proof",
    text: "Fictional or illustrative specimens are blocked from the public learning index by design.",
  },
  {
    title: "Withdrawal is atomic",
    text: "A revoked observation loses its card, detail page, search entry, schema and cached preview the same day.",
  },
  {
    title: "Human authority preserved",
    text: "A learning can describe a coordination pattern; it never implies automated safety or competition decisions.",
  },
];

export function LearningPrinciples() {
  return (
    <section className="bg-[#24163A] text-[#F6F5F0]">
      <div className={`${wrap} py-16 lg:py-[88px]`}>
        <Reveal className="max-w-[780px]">
          <h2 className="text-[clamp(1.8rem,3.2vw,2.25rem)] font-extrabold leading-[1.3] tracking-tight text-[#F6F5F0]">
            A learning explains an observation — it is never a guarantee.
          </h2>
          <p className="mt-3.5 text-[16px] leading-[1.65] text-[#F6F5F0]/78">
            Participation in a pilot does not by itself grant publication rights, and nothing here replaces the
            authority of the people who actually run an event.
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
