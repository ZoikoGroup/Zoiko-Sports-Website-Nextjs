import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { altBg, divider, Lead, line, sectionPad, SectionTitle, wrap } from "./shared";

const rules = [
  {
    title: "No credentials, ever",
    text: "Passwords, API keys, tokens and admin access are never requested or stored through this page.",
  },
  {
    title: "Synthetic examples only",
    text: "Every code sample and fixture uses fictional data, scanned for real identifiers before publication.",
  },
  {
    title: "No real system files",
    text: "Live exports, configuration files or vendor contracts are not collected during scoping.",
  },
  {
    title: "Categories before samples",
    text: "Data classification and provenance are documented before any example is ever discussed.",
  },
];

export function NeverPublic() {
  return (
    <section className={`${altBg} ${divider} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[760px]">
          <SectionTitle>What never appears in public documentation.</SectionTitle>
          <Lead className="mt-4">
            No credential field, secret, real record or production-calling control exists on this page or in any
            future release it describes.
          </Lead>
        </Reveal>

        <RevealGroup className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {rules.map((r) => (
            <RevealItem
              key={r.title}
              className={`h-full rounded-2xl border ${line} bg-white px-6 py-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-24px_rgba(29,20,51,0.35)]`}
            >
              <h3 className="font-heading text-[15px] font-semibold text-ink">{r.title}</h3>
              <p className="mt-3 text-[13.5px] leading-[1.6] text-ink-muted">{r.text}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
