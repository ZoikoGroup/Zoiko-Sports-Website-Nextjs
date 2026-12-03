import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { altBg, Lead, line, sectionPad, SectionTitle, wrap } from "./shared";

const paths = [
  {
    title: "Understand data questions",
    text: "See the categories, purposes and boundaries a reviewer typically asks about.",
    note: "A question card is not an inventory of what is collected.",
  },
  {
    title: "See legal notices",
    text: "Find the binding Privacy Policy and where this guide stops.",
    note: "This guide never substitutes for that notice.",
  },
  {
    title: "Manage available preferences",
    text: "Open cookie and regional privacy controls where they are actually deployed.",
    note: "A control is hidden, not faked, until it is live.",
  },
  {
    title: "Ask a question",
    text: "Raise a scoped privacy question through a reviewed, minimal-field path.",
    note: "Never a rights-request portal or file upload.",
  },
];

export function ReviewPaths() {
  return (
    <section className={`${altBg} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[780px]">
          <SectionTitle>Four ways to start a privacy review.</SectionTitle>
          <Lead className="mt-4">
            Most privacy questions fall into one of these tasks. Each links to the deepest currently approved detail —
            never past it.
          </Lead>
        </Reveal>

        <RevealGroup className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {paths.map((p) => (
            <RevealItem
              key={p.title}
              className={`flex h-full flex-col rounded-xl border ${line} bg-white px-6 py-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-24px_rgba(29,20,51,0.35)]`}
            >
              <h3 className="font-heading text-[16px] font-semibold text-ink">{p.title}</h3>
              <p className="mt-2.5 flex-1 text-[14px] leading-[1.6] text-ink-muted">{p.text}</p>
              <p className={`mt-5 border-t ${line} pt-4 text-[11.5px] italic leading-[1.55] text-ink/40`}>{p.note}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
