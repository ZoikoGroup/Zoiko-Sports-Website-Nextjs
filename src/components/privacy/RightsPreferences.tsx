import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { cream, divider, Lead, line, sectionPad, SectionTitle, StatusPill, wrap } from "./shared";

const controls = [
  {
    title: "Individual rights",
    status: "Routes to Legal",
    text: "Access, correction and deletion requests follow the process named in the applicable Privacy Policy — never a form on this page.",
  },
  {
    title: "Identity verification",
    status: "Caution",
    text: "Any verification step happens through a secure, official channel. Never upload identity or medical documents through a public form.",
  },
  {
    title: "Cookie preferences",
    status: "Not yet deployed",
    text: "Opens only once a functioning consent manager is deployed; a missing tool means a hidden control, not a broken one.",
  },
  {
    title: "Regional privacy choices",
    status: "Reserved",
    text: "A jurisdiction-specific choice appears only where it legally applies and actually operates.",
  },
];

export function RightsPreferences() {
  return (
    <section className={`bg-white ${divider} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[780px]">
          <SectionTitle className="max-w-[660px]">Rights and preferences, only where they actually work.</SectionTitle>
          <Lead className="mt-4">
            A control is hidden, not faked, until it is deployed, legally applicable and verified end to end.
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
            pilot inquiry, a rights request or any other public channel.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
