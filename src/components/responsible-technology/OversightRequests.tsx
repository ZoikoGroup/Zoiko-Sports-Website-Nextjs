import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { cream, divider, Lead, line, sectionPad, SectionTitle, StatusPill, wrap } from "./shared";

const controls = [
  {
    title: "Report a suspected error",
    status: "Not yet available",
    text: "Opens only once a staffed oversight channel is implemented and approved — never a blanket contest-every-output promise.",
  },
  {
    title: "Request an explanation",
    status: "Routes to Legal",
    text: "Would follow the Legal/Privacy process and applicable jurisdiction, not a self-service automated appeal.",
  },
  {
    title: "Correction & override",
    status: "Design preview",
    text: "A human reject, override or correction is a proposed design — publication-gated until implemented and tested.",
  },
  {
    title: "Privacy rights",
    status: "Routes to Legal",
    text: "Access, correction and deletion rights under applicable law follow the process named in the Privacy Policy, not this page.",
  },
];

export function OversightRequests() {
  return (
    <section className={`bg-white ${divider} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[780px]">
          <SectionTitle className="max-w-[740px]">Oversight requests, only where they actually work.</SectionTitle>
          <Lead className="mt-4">
            A control is shown as unavailable, not faked, until it is implemented, legally applicable and verified end
            to end.
          </Lead>
        </Reveal>

        <RevealGroup className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {controls.map((c) => (
            <RevealItem
              key={c.title}
              className={`h-full rounded-xl border ${line} ${cream} px-6 py-7 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_18px_40px_-24px_rgba(29,20,51,0.35)]`}
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-heading text-[15px] font-semibold leading-snug text-ink">{c.title}</h3>
                <StatusPill>{c.status}</StatusPill>
              </div>
              <p className="mt-2.5 text-[13.5px] leading-[1.6] text-ink-muted">{c.text}</p>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal delay={0.2} className={`mt-7 rounded-xl border ${line} ${cream} px-6 py-6`}>
          <p className="font-heading text-[14px] font-semibold text-ink">
            Please do not send sensitive information through a public form.
          </p>
          <p className="mt-1.5 text-[13px] leading-[1.6] text-ink-muted">
            That includes athlete, medical, safeguarding, identification or access-credential information — through a
            pilot inquiry, an oversight report or any other public channel.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
