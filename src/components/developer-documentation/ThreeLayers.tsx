import { Fragment } from "react";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { cream, divider, Lead, line, sectionPad, SectionTitle, wrap } from "./shared";

const chain = ["Sent", "Delivered", "Acknowledged (human)", "Decision approved"];

const principles = [
  {
    title: "Signed contracts only",
    text: "Endpoints, fields and examples are generated from an approved, versioned OpenAPI/AsyncAPI contract — never a hand-typed guess.",
  },
  {
    title: "Deny by default",
    text: "Access to any organization, event or record is denied unless specifically authorized — a valid credential alone proves nothing.",
  },
  {
    title: "Transport ≠ decision",
    text: "A delivered webhook or 2xx response is never read as a human acknowledgment or an authorized competition or venue decision.",
  },
  {
    title: "Synthetic examples only",
    text: "Every sample payload uses fictional organizations, athletes and venues, scanned before publication.",
  },
  {
    title: "Fail-closed publishing",
    text: "A page missing any required signature — technical, security, privacy, commercial or QA — does not go live.",
  },
];

export function ThreeLayers() {
  return (
    <section className={`bg-white ${divider} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[770px]">
          <SectionTitle>Three layers, never collapsed into one.</SectionTitle>
          <Lead className="mt-4">
            A future webhook or API response proves transport, not a human decision. Delivery, acknowledgment and an
            authorized competition or venue decision stay visually and structurally separate.
          </Lead>
        </Reveal>

        <Reveal delay={0.1} className={`mt-9 rounded-2xl border ${line} ${cream} px-6 py-7`}>
          <ol className="flex flex-wrap items-center gap-x-2.5 gap-y-3">
            {chain.map((c, i) => (
              <Fragment key={c}>
                {i > 0 && (
                  <li aria-hidden className="text-[13px] text-ink/40">
                    →
                  </li>
                )}
                <li className="rounded-full border border-[#E3E0D6] bg-white px-4 py-2 font-heading text-[13.5px] font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-ink">
                  {c}
                </li>
              </Fragment>
            ))}
          </ol>
        </Reveal>

        <p className="mt-10 text-[13px] text-ink/45">
          Text equivalent of the proposed event-state diagram — no stage implies the next was reached.
        </p>

        <RevealGroup className="mt-8 grid gap-1 sm:grid-cols-2 lg:grid-cols-5">
          {principles.map((p) => (
            <RevealItem
              key={p.title}
              className="h-full border border-brand-yellow/70 border-t-2 border-t-brand-yellow bg-white px-5 py-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-24px_rgba(29,20,51,0.35)]"
            >
              <h3 className="font-heading text-[15px] font-semibold text-ink">{p.title}</h3>
              <p className="mt-2.5 text-[13px] leading-[1.6] text-ink-muted">{p.text}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
