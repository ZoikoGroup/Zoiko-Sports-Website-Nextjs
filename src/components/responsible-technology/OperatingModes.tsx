import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { altBg, cream, divider, Label, Lead, line, Photo, sectionPad, SectionTitle, StatusPill, wrap } from "./shared";

const modes = [
  {
    title: "RT0 · Withheld",
    text: "Default. No route, header/footer item, index, schema or claim of AI capability exists anywhere public.",
  },
  {
    title: "RT1 · Bounded",
    text: "A claim-limited page may describe only an approved, actually released capability, its exclusions and human review — once every named owner signs off.",
  },
  {
    title: "RT2 · Expanded",
    text: "Additional verified use-cases, evaluated contexts and a staffed issue channel — gated on per-feature technical, legal and accessibility evidence.",
  },
  {
    title: "RT3 · Held/Stale",
    text: "An affected claim is hidden or shown as unknown the moment evaluation expires, an incident emerges or ownership lapses.",
  },
  {
    title: "RT4 · Withdrawn",
    text: "Unpublished from every channel — header, footer, cache, schema and search — with a restricted correction trail preserved.",
  },
];

// The heading says seven topics, but the design shows six cards beside the photo — built as designed.
const topics = [
  {
    title: "Human authority & decision boundary",
    status: "Documented principle",
    text: "Why a record or model output never itself grants sporting, safety or venue authority.",
  },
  {
    title: "Assistance vs. automation definitions",
    status: "Design preview",
    text: "How human workflow, rules-based automation, AI assistance and consequential decisions are distinguished.",
  },
  {
    title: "Verified capability scope",
    status: "Not published",
    text: "An inventory of actually released AI or automated-decision features, if any exist.",
  },
  {
    title: "Output provenance & correction",
    status: "Design preview",
    text: "How a generated output would be sourced, versioned and corrected by an authorized person.",
  },
  {
    title: "Oversight & issue reporting",
    status: "Not published",
    text: "How a suspected erroneous output would be reported and routed.",
  },
  {
    title: "Evaluation evidence & limitations",
    status: "Not published",
    text: "Methodology, context, reviewer and known gaps behind any accuracy or fairness figure.",
  },
];

const register = [
  {
    topic: "Human authority boundary",
    summary:
      "Operational, safety, competition, medical, emergency and safeguarding decisions stay with authorized people; software cannot confer that authority.",
    status: "Documented principle",
  },
  {
    topic: "Technology type definitions",
    summary:
      "Human workflow, rules-based automation, AI assistance and consequential decisions are defined separately; automation is never silently relabeled AI.",
    status: "Design preview",
  },
  {
    topic: "Verified capability scope",
    summary:
      "No AI or automated-decision capability is released or evidenced today; an inventory would require a named owner, market and evidence per capability.",
    status: "Not published",
  },
  {
    topic: "Provider & third-party disclosure",
    summary: "No model or vendor name is published without legal right, security vetting and approved scope.",
    status: "Not published",
  },
  {
    topic: "Evaluation evidence",
    summary:
      "No accuracy, fairness or performance figure is published without methodology, dataset, context and named reviewer.",
    status: "Not published",
  },
  {
    topic: "Data origin & input",
    summary: "No prompt box, upload path or athlete/medical data collection exists on this page.",
    status: "Design preview",
  },
  {
    topic: "Output provenance & correction",
    summary:
      "A future generated output would carry source, version and non-authoritative labeling pending human verification.",
    status: "Design preview",
  },
  {
    topic: "Oversight & issue reporting",
    summary:
      "No report-an-error channel is staffed yet; a future channel would route by type, not share one unstaffed inbox.",
    status: "Not published",
  },
  {
    topic: "Certifications & audits",
    summary: "No AI-specific certification, audit outcome or compliance badge is claimed by this guide.",
    status: "Not published",
  },
];

const th = "px-4 py-4 text-left text-[10.5px] font-semibold uppercase tracking-[0.1em] text-ink/45";
const td = "px-4 py-5 align-top text-[13.5px] leading-[1.55]";

export function OperatingModes() {
  return (
    <section className={`${altBg} ${divider} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[780px]">
          <SectionTitle className="max-w-[760px]">Five operating modes, applied to every future claim.</SectionTitle>
          <Lead className="mt-4">
            Before a sentence about a capability, a provider or an evaluation result is published, it is classified into
            one of these modes. The mode determines what can be said publicly, and what evidence has to exist behind it.
          </Lead>
        </Reveal>

        <RevealGroup className="mt-9 grid gap-1 sm:grid-cols-2 lg:grid-cols-5">
          {modes.map((m) => (
            <RevealItem
              key={m.title}
              className="h-full border border-t-2 border-[#24173f] bg-white px-5 py-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-24px_rgba(29,20,51,0.35)]"
            >
              <h3 className="font-heading text-[15px] font-semibold text-ink">{m.title}</h3>
              <p className="mt-2 text-[13px] leading-[1.6] text-ink-muted">{m.text}</p>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal className="mt-12">
          <h3 className="text-[clamp(1.2rem,1.8vw,1.4rem)] font-bold tracking-tight text-ink">
            Seven topics a technology-governance review usually covers.
          </h3>
        </Reveal>

        <div className="mt-6 grid gap-5 lg:grid-cols-[1fr_484px]">
          <RevealGroup className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {topics.map((t) => (
              <RevealItem
                key={t.title}
                className={`flex h-full flex-col rounded-xl border ${line} ${cream} px-6 py-7 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_18px_40px_-24px_rgba(29,20,51,0.35)]`}
              >
                {/* The pill drops below the title when the card is too narrow for both */}
                <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-2">
                  <h4 className="font-heading text-[15.5px] font-semibold leading-snug text-ink">{t.title}</h4>
                  <StatusPill>{t.status}</StatusPill>
                </div>
                <p className="mt-2.5 text-[14px] leading-[1.6] text-ink-muted">{t.text}</p>
              </RevealItem>
            ))}
          </RevealGroup>

          <Reveal delay={0.2} className="min-h-[320px]">
            <Photo
              src="/images/responsible-technology/topics-football-volley.webp"
              alt="A footballer in a light blue shirt leaping sideways to volley a red and white ball on a grass field"
              sizes="(min-width: 1024px) 484px, 95vw"
              className="h-full min-h-[320px] w-full"
            />
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mt-12">
          <Label>Current claim register</Label>
          <div className={`mt-4 overflow-x-auto rounded-xl border ${line} bg-white`}>
            <table className="w-full min-w-[680px] border-collapse">
              <thead className={cream}>
                <tr>
                  <th scope="col" className={`${th} w-[26%]`}>
                    Topic
                  </th>
                  <th scope="col" className={`${th} border-l ${line}`}>
                    Public summary / limitation
                  </th>
                  <th scope="col" className={`${th} border-l ${line} w-[24%]`}>
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {register.map((r) => (
                  <tr key={r.topic} className={`border-t ${line} transition-colors duration-300 hover:bg-[#FAF9F5]`}>
                    <th scope="row" className={`${td} text-left font-heading font-semibold text-ink`}>
                      {r.topic}
                    </th>
                    <td className={`${td} border-l ${line} text-ink-muted`}>{r.summary}</td>
                    <td className={`${td} border-l ${line} text-[12.5px] font-semibold text-ink/45`}>{r.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-[12px] text-ink/45">
            No row above is a certification, audit result or legal notice. An expired or withdrawn claim would be
            removed, not left showing a stale date.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
