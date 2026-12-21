import { Reveal } from "@/components/ui/Reveal";
import { cream, Lead, line, sectionPad, SectionTitle, wrap } from "./shared";

const scope = [
  { title: "Schedule", text: "A proposed approach to connecting fixture timing with preparation." },
  { title: "Readiness", text: "A conceptual model of owners, dependencies and review paths." },
  { title: "Notifications", text: "Scoped during a pilot design discussion." },
  { title: "Integrations", text: "Required imports and current systems are assessed during scoping." },
];

export function InScope() {
  return (
    <section className={sectionPad}>
      <div className={wrap}>
        <Reveal className="max-w-[790px]">
          <SectionTitle>What is in scope.</SectionTitle>
          <Lead className="mt-5">
            Separate what exists from what is proposed. Sports, markets and pilot scope are confirmed in writing, not
            assumed.
          </Lead>
        </Reveal>

        <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {scope.map((s, i) => (
            <Reveal
              key={s.title}
              delay={i * 0.08}
              className={`h-full rounded-[12px] border ${line} ${cream} px-6 py-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_36px_-22px_rgba(36,22,58,0.4)]`}
            >
              <h3 className="font-heading text-[17px] font-bold text-[#24163A]">{s.title}</h3>
              <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#4A4458]">{s.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
