import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { altBg, cream, divider, Lead, sectionPad, SectionTitle, wrap } from "./shared";

const states = [
  { title: "Evaluated", text: "Publish the precise tested result, its scope, method, date and owner." },
  { title: "Partially evaluated", text: "Publish only the supported subset, with its limits named alongside it." },
  { title: "Known issue", text: "State the confirmed limitation with an alternative and a review owner." },
  { title: "Not tested", text: "Say so plainly — never shown or implied as a pass." },
  { title: "Not applicable", text: "Note the criterion does not apply to this surface, with the reason." },
];

export function ResultStates() {
  return (
    <section className={`${altBg} ${divider} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[780px]">
          <SectionTitle className="max-w-[740px]">
            WCAG 2.2 AA is our design target — here is how a result would be classified.
          </SectionTitle>
          <Lead className="mt-4">
            WCAG 2.2 AA guides design and release testing across Zoiko Sports. No site-wide verified conformance result
            is established today. Before any criterion result is published, it is classified using the states below —
            &quot;not tested&quot; is never shown or implied as a pass.
          </Lead>
        </Reveal>

        <RevealGroup className="mt-9 grid gap-1 sm:grid-cols-2 lg:grid-cols-5">
          {states.map((s) => (
            <RevealItem
              key={s.title}
              className={`h-full border border-t-2 border-brand-yellow/70 border-t-brand-yellow ${cream} px-5 py-6 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_18px_40px_-24px_rgba(29,20,51,0.35)]`}
            >
              <h3 className="font-heading text-[15px] font-semibold text-ink">{s.title}</h3>
              <p className="mt-2 text-[13px] leading-[1.6] text-ink-muted">{s.text}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
