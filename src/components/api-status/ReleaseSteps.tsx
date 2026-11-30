import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { cream, divider, Lead, line, sectionPad, SectionTitle, wrap } from "./shared";

const steps = [
  {
    title: "Qualify",
    text: "Confirm which released interfaces and organizations a monitored status view would actually need to cover.",
  },
  { title: "Scope", text: "Name exact components, measurement definitions and public-safe labels in writing." },
  {
    title: "Configure",
    text: "Build and test monitoring, rollup logic and publication controls in an isolated sandbox — never live by default.",
  },
  { title: "Operate", text: "Only a signed G3 release publishes, with named owners and dual-control incident review." },
  { title: "Evaluate", text: "Audit freshness, rollup accuracy and incident chronology against the written scope." },
];

export function ReleaseSteps() {
  return (
    <section className={`bg-white ${divider} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[770px]">
          <SectionTitle>Qualify → scope → configure → operate → evaluate.</SectionTitle>
          <Lead className="mt-4">
            Five steps lead to a signed G3 release — never a self-service publish. Reading this page does not move the
            status destination any closer to live.
          </Lead>
        </Reveal>

        <RevealGroup className={`mt-9 overflow-hidden rounded-xl border ${line} ${cream}`}>
          {steps.map((s, i) => (
            <RevealItem
              key={s.title}
              className={`group flex gap-4 px-6 py-5 transition-colors duration-300 hover:bg-white ${
                i > 0 ? `border-t ${line}` : ""
              }`}
            >
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#24163A] text-[11px] font-bold text-brand-yellow transition-transform duration-300 group-hover:scale-110">
                {i + 1}
              </span>
              <div>
                <h3 className="font-heading text-[14.5px] font-semibold text-ink">{s.title}</h3>
                <p className="mt-0.5 text-[13.5px] leading-[1.55] text-ink-muted">{s.text}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
