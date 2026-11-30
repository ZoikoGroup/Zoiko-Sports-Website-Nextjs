import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { altBg, cream, divider, Lead, line, sectionPad, SectionTitle, wrap } from "./shared";

const routes = [
  {
    title: "Technical evaluator",
    text: "Determine whether a tested interface exists and what access it would require.",
    note: "No token or account claims until identity infrastructure exists.",
  },
  {
    title: "Implementation partner",
    text: "Explore how schedules, approvals and event-day exceptions might exchange.",
    note: "No unvalidated reseller, partner API or support entitlement.",
  },
  {
    title: "Security / privacy reviewer",
    text: "Verify scopes, retention, secret handling and data rights before anything is approved.",
    note: "No customer secrets collected through a public contact form.",
  },
  {
    title: "Internal API / platform owner",
    text: "Maintain version, coverage, deprecation and specification proofs.",
    note: "Production publication needs named release sign-off, not this page.",
  },
];

export function FourRoutes() {
  return (
    <section className={`${altBg} ${divider} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[760px]">
          <SectionTitle>Four routes in, none a self-service signup.</SectionTitle>
          <Lead className="mt-4">
            Each audience reads published scope or submits one shared inquiry — never a developer account, token or
            partner certification.
          </Lead>
        </Reveal>

        <RevealGroup className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {routes.map((r) => (
            <RevealItem
              key={r.title}
              className={`flex h-full flex-col rounded-2xl border ${line} ${cream} px-6 py-7 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_18px_40px_-24px_rgba(29,20,51,0.35)]`}
            >
              <h3 className="font-heading text-[16.5px] font-semibold leading-[1.35] text-ink">{r.title}</h3>
              <p className="mt-3 flex-1 text-[14px] leading-[1.6] text-ink-muted">{r.text}</p>
              <p className={`mt-4 border-t ${line} pt-4 text-[12px] italic leading-[1.55] text-ink/45`}>{r.note}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
