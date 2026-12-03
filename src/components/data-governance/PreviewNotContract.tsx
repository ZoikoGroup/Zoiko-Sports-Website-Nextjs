import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { wrap } from "./shared";

const destinations = [
  {
    title: "Trust → Data Governance (this page)",
    tag: "Design preview",
    text: "An internal design preview of governance principles, reviewed by Product and Data Governance — not yet an approved public destination.",
  },
  {
    title: "Legal → Privacy Policy",
    tag: "Legal-governed",
    text: "The binding notice for data handling, entity, effective date and jurisdiction — owned by Legal.",
  },
  {
    title: "Signed pilot or customer terms",
    tag: "Contract-governed",
    text: "Contract-specific retention, export, deletion and joint-record commitments live in the applicable signed agreement.",
  },
];

export function PreviewNotContract() {
  return (
    <section className="bg-[#24173f] text-white">
      <div className={`${wrap} py-16 lg:py-24`}>
        <Reveal className="max-w-[800px]">
          <h2 className="text-[clamp(1.8rem,3.2vw,2.4rem)] font-bold leading-[1.22] tracking-tight">
            A design preview, not a governing contract.
          </h2>
          <p className="mt-4 text-[15.5px] leading-[1.7] text-white/70">
            Read the applicable Privacy Policy and any signed terms for binding notices, retention, export and deletion
            commitments. This page never replaces, recites or anticipates those documents.
          </p>
        </Reveal>

        <RevealGroup className="mt-10 grid md:grid-cols-3">
          {destinations.map((d) => (
            <RevealItem
              key={d.title}
              className="h-full border border-t-2 border-brand-yellow/60 border-t-brand-yellow bg-white/[0.04] px-6 py-6 transition-colors duration-300 hover:bg-white/[0.08]"
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-heading text-[15px] font-semibold">{d.title}</h3>
                <span className="inline-flex shrink-0 items-center whitespace-nowrap rounded-full bg-white/15 px-2.5 py-1 text-[9.5px] font-semibold uppercase tracking-[0.1em] text-white/65">
                  {d.tag}
                </span>
              </div>
              <p className="mt-2.5 text-[13.5px] leading-[1.6] text-white/60">{d.text}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
