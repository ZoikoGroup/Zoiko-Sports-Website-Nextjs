import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { cream, Label, Lead, line, sectionPad, SectionTitle, StatusPill, wrap } from "./shared";

const types = [
  {
    group: "Learn",
    title: "Product Guides",
    text: "Workflow and usage guidance matched to released product scope.",
    status: "GATED",
  },
  {
    group: "Learn",
    title: "Insights & Research",
    text: "Original, dated and sourced operational analysis.",
    status: "EDITORIAL OWNER REQUIRED",
  },
  {
    group: "Learn",
    title: "Events & Webinars",
    text: "Published only when an active, registered program exists.",
    status: "GATED",
  },
  {
    group: "Proof",
    title: "Customer Stories",
    text: "Explicit customer permission and substantiated, attributable results.",
    status: "GATED",
  },
  {
    group: "Proof",
    title: "Pilot Learnings",
    text: "Aggregated, privacy-reviewed learnings — never identifiable cohorts.",
    status: "GATED",
  },
  {
    group: "Proof",
    title: "Release Notes",
    text: "Real, released product surfaces and controlled version records.",
    status: "GATED",
  },
  {
    group: "Get Help",
    title: "Help Center",
    text: "Maintained, searchable self-service content with an active owner.",
    status: "GATED",
  },
  {
    group: "Get Help",
    title: "Developer Docs",
    text: "Technical documentation for interfaces that are actually public.",
    status: "FUTURE",
  },
  {
    group: "Get Help",
    title: "Contact Support",
    text: "Staffed, tested routing for authenticated or contracted users.",
    status: "GATED",
  },
  {
    group: "Utility",
    title: "FAQs",
    text: "One canonical answer index at /faqs — never duplicated here.",
    status: "PUBLISHED",
  },
];

export function ContentTypes() {
  return (
    <section id="publication-status" className={`scroll-mt-24 border-y ${line} bg-white ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[760px]">
          <SectionTitle>Every content type is gated independently.</SectionTitle>
          <Lead className="mt-3.5">
            Visibility in the Resources menu is not a promise that a category is populated. Each type below publishes
            only once its own owner, evidence and rights test pass — no &quot;coming soon&quot; labels and no disabled
            links.
          </Lead>
        </Reveal>

        <RevealGroup className={`mt-8 overflow-hidden rounded-2xl border ${line} ${cream}`}>
          {types.map((t, i) => (
            <RevealItem
              key={t.title}
              className={`flex flex-wrap items-center justify-between gap-3 px-6 py-[18px] transition-colors duration-300 hover:bg-white ${
                i > 0 ? "border-t border-[#ECE8E0]" : ""
              }`}
            >
              <div>
                <Label className="text-[10.5px]">{t.group}</Label>
                <h3 className="mt-1 font-heading text-[15px] font-bold text-[#24163A]">{t.title}</h3>
                <p className="mt-0.5 text-[13px] leading-[1.5] text-ink-muted">{t.text}</p>
              </div>
              <StatusPill className="px-[11px] py-[5px]">{t.status}</StatusPill>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
