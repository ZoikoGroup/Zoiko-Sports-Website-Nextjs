import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { cream, divider, Lead, line, sectionPad, SectionTitle, wrap } from "./shared";

const terms = [
  {
    term: "Service state",
    meaning: "A reviewed description of a specific operating condition at a specific time, shown only when verified.",
    notClaimed: "a continuous or guaranteed condition.",
  },
  {
    term: "Coordination record",
    meaning: "A timestamped entry for a request, approval, notification or exception within an event.",
    notClaimed: "proof that every participant has read or acted on it.",
  },
  {
    term: "Human decision",
    meaning: "An authorized person’s approval, rejection or hold — the system records it, never substitutes for it.",
    notClaimed: "an automatic or system-generated approval.",
  },
  {
    term: "Acknowledgment",
    meaning: "A recipient’s confirmed receipt, evidenced separately from technical delivery.",
    notClaimed: "that delivery alone means a message was read or actioned.",
  },
];

export function ReliabilityTerms() {
  return (
    <section className={`border-b ${line} bg-white ${divider} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[780px]">
          <SectionTitle>Direct answer: what reliability means here.</SectionTitle>
          <Lead className="mt-3.5">
            Coordination reliability is defined separately from a platform-wide guarantee and from venue safety. Each
            term below has a proposed meaning and an explicit boundary.
          </Lead>
        </Reveal>

        <RevealGroup className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4">
          {terms.map((t) => (
            <RevealItem
              key={t.term}
              className={`flex h-full flex-col border ${line} border-t-[2.4px] border-t-[#FDCF24] ${cream} px-5 py-6 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_18px_40px_-24px_rgba(29,20,51,0.35)]`}
            >
              <h3 className="font-heading text-[15px] font-extrabold text-[#24163A]">{t.term}</h3>
              <p className="mt-2 flex-1 text-[13px] leading-[1.5] text-ink-muted">{t.meaning}</p>
              <p className={`mt-3 border-t ${line} pt-2 text-[12px] italic leading-[1.5] text-[#9C96A8]`}>
                Not claimed: {t.notClaimed}
              </p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
