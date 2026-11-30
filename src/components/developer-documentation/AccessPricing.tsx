import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { divider, Lead, sectionPad, SectionTitle, wrap } from "./shared";

const questions = [
  {
    q: "Is there a public API today?",
    a: "No. The supplied requirements do not establish a currently available public API; any future access needs explicit product and technical verification.",
  },
  {
    q: "Can I get an API key or developer account?",
    a: "Not from this page. A credential interface would need a tested identity service, organization permissions and a published access policy first.",
  },
  {
    q: "Are webhooks supported for event-day changes?",
    a: "APIs and webhooks remain gated. A future contract would need tested events, payloads and verified failure behavior before publication.",
  },
  {
    q: "Which sports or systems can be integrated?",
    a: "No general supported-sports or connector catalogue is confirmed. Coverage is validated per sport, workflow and interface during scoping.",
  },
];

export function AccessPricing() {
  return (
    <section className={`bg-white ${divider} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[760px]">
          <SectionTitle>Access, pricing and support — only with a signed owner.</SectionTitle>
          <Lead className="mt-3">
            Protocols, coverage, pricing and support policy require written, dated approval. None of the below is a
            commitment.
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
