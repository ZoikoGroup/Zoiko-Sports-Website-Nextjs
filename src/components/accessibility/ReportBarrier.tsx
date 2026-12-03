import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { cream, divider, Lead, line, sectionPad, SectionTitle, StatusPill, wrap } from "./shared";

const rules = [
  {
    title: "No disability disclosure required",
    text: "A barrier report never requires a diagnosis, medical documentation or disability label.",
  },
  {
    title: "Minimal data only",
    text: "Page or feature, steps to reproduce, and what happened — optional browser or assistive-technology context helps.",
  },
  {
    title: "No sensitive attachments",
    text: "Never send passwords, medical details, participant records or other sensitive information.",
  },
  {
    title: "No invented SLA",
    text: "Until a staffed process is approved, we will not promise a response time we cannot keep.",
  },
];

export function ReportBarrier() {
  return (
    <section className={`bg-white ${divider} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[780px]">
          <SectionTitle>Report an accessibility barrier.</SectionTitle>
          <Lead className="mt-4">
            A single, non-sales route to report a barrier would appear here once Support, Legal and Accessibility verify
            a monitored, accessible intake. Describing a barrier never requires a disability label, diagnosis or medical
            documentation.
          </Lead>
        </Reveal>

        {/* No live route yet: the panel says so instead of linking somewhere unmonitored */}
        <Reveal
          delay={0.1}
          className={`mt-9 rounded-xl border border-dashed border-[#D9D5C8] ${cream} px-6 py-8 sm:px-8`}
        >
          <StatusPill>Report route withheld — pending verified channel</StatusPill>
          <p className="mt-4 max-w-[620px] text-[14.5px] leading-[1.65] text-ink">
            We have not published a verified, monitored accessibility intake for this scope yet. A contact route will
            appear here only after it is confirmed staffed and tested — we will not display a route that leads nowhere,
            and we will not promise a response time we cannot keep.
          </p>
        </Reveal>

        <RevealGroup className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {rules.map((r) => (
            <RevealItem
              key={r.title}
              className={`h-full rounded-xl border ${line} bg-white px-6 py-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-24px_rgba(29,20,51,0.35)]`}
            >
              <h3 className="font-heading text-[15px] font-semibold text-ink">{r.title}</h3>
              <p className="mt-2.5 text-[13.5px] leading-[1.6] text-ink-muted">{r.text}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
