import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { altBg, Lead, line, sectionPad, SectionTitle, StateBadge, wrap } from "./shared";

const acknowledgments = [
  {
    role: "Officials",
    symbol: "✓",
    badge: "Acknowledged",
    tone: "green" as const,
    text: "Update shared at 12:16 and acknowledged.",
  },
  {
    role: "Clubs",
    symbol: "✓",
    badge: "Acknowledged",
    tone: "green" as const,
    text: "Update shared at 12:16 and acknowledged.",
  },
  {
    role: "Stewarding role",
    symbol: "⌛",
    badge: "Pending, then acknowledged",
    tone: "yellow" as const,
    text: "Pending at 12:16. Acknowledgment recorded at 12:18.",
  },
];

export function DecisionVsAcknowledgment() {
  return (
    <section className={`${altBg} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[780px]">
          <SectionTitle>A decision is not an acknowledgment.</SectionTitle>
          <Lead className="mt-3.5">
            The change was approved at 12:15. Sharing it, and each group confirming it, are separate records.
          </Lead>
        </Reveal>

        <RevealGroup className="mt-7 grid gap-2.5 md:grid-cols-3">
          {acknowledgments.map((item) => (
            <RevealItem key={item.role} className={`rounded-[14px] border ${line} bg-white p-[23px]`}>
              <h3 className="font-heading text-[16px] font-extrabold text-[#24163A]">{item.role}</h3>
              <div className="mt-3">
                <StateBadge symbol={item.symbol} label={item.badge} tone={item.tone} />
              </div>
              <p className="mt-3 text-[13.5px] leading-[1.5] text-[#4A4458]">{item.text}</p>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal delay={0.1}>
          <div className={`mt-7 rounded-xl border ${line} border-l-[5px] border-l-[#FDCF24] bg-white px-[27px] py-[18px]`}>
            <p className="text-[14.5px] leading-[1.6] text-[#4A4458]">
              At 12:18 the stewarding lead’s acknowledgment is recorded. It is evidence of receipt, never a retroactive
              approval of the decision. Recipients appear as role categories only.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
