import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { altBg, Lead, line, sectionPad, SectionTitle, wrap } from "./shared";

const aims = [
  {
    title: "Fewer unclear handoffs",
    text: "Each handoff has a stage, an actor and a status, so the next person knows what is theirs.",
  },
  {
    title: "Clearer attribution",
    text: "Who requested, who contributed, who decided and who was told is on the record.",
  },
  {
    title: "Scoped follow-up",
    text: "Organizations follow up on what they are entitled to see, without exposing what they are not.",
  },
];

export function TeamAims() {
  return (
    <section className={`${altBg} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[780px]">
          <SectionTitle>What teams are aiming for.</SectionTitle>
          <Lead className="mt-3.5">
            Qualitative intentions, not measured results. This page publishes no performance figures.
          </Lead>
        </Reveal>

        <RevealGroup className="mt-8 grid gap-2.5 md:grid-cols-3">
          {aims.map((item) => (
            <RevealItem key={item.title} className={`rounded-2xl border ${line} bg-white p-[29px]`}>
              <h3 className="font-heading text-[20px] font-extrabold leading-[1.3] text-[#24163A]">{item.title}</h3>
              <p className="mt-2.5 text-[15px] leading-[1.6] text-[#5D5670]">{item.text}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
