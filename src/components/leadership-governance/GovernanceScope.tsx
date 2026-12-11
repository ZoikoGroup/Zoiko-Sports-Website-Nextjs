import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { altBg, Lead, line, sectionPad, SectionTitle, wrap } from "./shared";

const scope = [
  {
    title: "What this page can state",
    text: "Source-supported entity relationships, headquarters facts and the review process a claim must pass before publication.",
  },
  {
    title: "What requires separate approval",
    text: "Named individuals and titles, any board or committee description, independence or conflict-of-interest language, and portraits or quotes.",
  },
];

export function GovernanceScope() {
  return (
    <section className={`border-b ${line} ${altBg} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[760px]">
          <SectionTitle>Governance scope</SectionTitle>
          <Lead className="mt-4 text-[15px]">
            This specification describes how governance information will be published once verified — it is not itself
            a governance claim. The supplied source material does not establish a public board, committee, certification
            or regulatory status for Zoiko Sports or Zoiko Tech Inc.
          </Lead>
        </Reveal>

        <RevealGroup className="mt-8 grid gap-3 md:grid-cols-2">
          {scope.map((s) => (
            <RevealItem
              key={s.title}
              className={`rounded-xl border ${line} bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_36px_-24px_rgba(36,22,58,0.4)]`}
            >
              <h3 className="font-heading text-[14.5px] font-bold text-[#24163A]">{s.title}</h3>
              <p className="mt-2.5 text-[13.5px] leading-[1.6] text-ink-muted">{s.text}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
