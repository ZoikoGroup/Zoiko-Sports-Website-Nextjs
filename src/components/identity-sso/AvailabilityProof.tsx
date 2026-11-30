import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { divider, Lead, sectionPad, SectionTitle, wrap } from "./shared";

const questions = [
  {
    q: "Which protocols are supported?",
    a: "No protocol is confirmed supported. SAML and OpenID Connect are evaluated options, not shipped features.",
  },
  {
    q: "Is MFA included?",
    a: "No MFA guarantee follows from this page. Authentication policy is reviewed and evidenced per deployment.",
  },
  {
    q: "What happens during an IdP outage?",
    a: "Outage and recovery behavior would be defined and tested for a specific deployment; no fallback is confirmed today.",
  },
  {
    q: "Can we get a fixed price or SLA?",
    a: "Not from this page. Pricing, terms and support commitments are set out in a written pilot scope.",
  },
];

export function AvailabilityProof() {
  return (
    <section className={`bg-white ${divider} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[760px]">
          <SectionTitle>Availability, support and proof — only with a signed owner.</SectionTitle>
          <Lead className="mt-3">
            Protocols, pricing, markets and evidence require a written pilot scope. None of the below is a commitment.
          </Lead>
        </Reveal>

        <RevealGroup className="mt-9 grid gap-x-7 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {questions.map((x) => (
            <RevealItem key={x.q} className="group border-t-2 border-ink pt-5">
              <h3 className="font-heading text-[14.5px] font-semibold text-ink transition-colors duration-300 group-hover:text-brand-blue">
                {x.q}
              </h3>
              <p className="mt-2 text-[13.5px] leading-[1.6] text-ink-muted">{x.a}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
