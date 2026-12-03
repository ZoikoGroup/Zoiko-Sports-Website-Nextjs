import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { cream, divider, Lead, line, sectionPad, SectionTitle, wrap } from "./shared";

const principles = [
  {
    title: "Recommendation, not decision",
    text: "An automated or AI-generated output is information to weigh — never itself an approval, certification or sanction.",
  },
  {
    title: "Authority is named, not inferred",
    text: "Competition, venue, medical, safeguarding and emergency authority stays with the specific authorized person for that scope.",
  },
  {
    title: "Evidence before assertion",
    text: "An accuracy figure, provider name or capability claim is published only once backed by approved evidence.",
  },
  {
    title: "Nothing silently relabeled",
    text: "Rules-based automation is never presented as AI, and AI assistance is never presented as a decision.",
  },
];

const actors = [
  {
    actor: "Model / system",
    receives: "Generates suggestion",
    authorizes: "No",
    example: "Flags a possible start-time conflict for review",
  },
  {
    actor: "Competition director / official",
    receives: "Reviews suggestion",
    authorizes: "Yes, within named authority",
    example: "Approves or rejects the flagged delay",
  },
  {
    actor: "Venue duty holder",
    receives: "Reviews suggestion",
    authorizes: "Venue & safety scope only",
    example: "Confirms venue-specific safety status",
  },
  {
    actor: "Record steward",
    receives: "Logs outcome",
    authorizes: "No — routes to authorized decider",
    example: "Records the decision and its author",
  },
];

const th = "px-4 py-4 text-left text-[10.5px] font-semibold uppercase tracking-[0.1em] text-ink/45";
const td = "px-4 py-4 align-top text-[13px] leading-[1.55]";

export function AuthorityBoundary() {
  return (
    <section className={`bg-white ${divider} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[780px]">
          <SectionTitle className="max-w-[700px]">Authorized people decide. Software never does, by design.</SectionTitle>
          <Lead className="mt-4">
            Operational, safety, competition, medical, emergency and safeguarding decisions are intended to stay with
            the specific authorized person for that scope. A model output, status page or site editor cannot confer that
            authority — that distinction is proposed to hold regardless of release stage.
          </Lead>
        </Reveal>

        <RevealGroup className="mt-9 grid gap-1 sm:grid-cols-2 lg:grid-cols-4">
          {principles.map((p) => (
            <RevealItem
              key={p.title}
              className="h-full border border-t-2 border-brand-yellow/70 border-t-brand-yellow bg-white px-5 py-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-24px_rgba(29,20,51,0.35)]"
            >
              <h3 className="font-heading text-[14.5px] font-semibold text-ink">{p.title}</h3>
              <p className="mt-2 text-[13px] leading-[1.6] text-ink-muted">{p.text}</p>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal className="mt-14 max-w-[720px]">
          <h3 className="text-[clamp(1.2rem,1.8vw,1.4rem)] font-bold tracking-tight text-ink">
            Illustrative decision-rights comparison.
          </h3>
          <p className="mt-3 text-[14.5px] leading-[1.7] text-ink-muted">
            No actor receives unconditional decision authority merely by receiving an output. Every value below is a
            design intent, pending implementation and signed evidence.
          </p>
        </Reveal>

        <Reveal delay={0.1} className={`mt-6 overflow-x-auto rounded-xl border ${line} bg-white`}>
          <table className="w-full min-w-[820px] border-collapse">
            <thead className={cream}>
              <tr>
                <th scope="col" className={`${th} w-[25%]`}>
                  Actor
                </th>
                <th scope="col" className={`${th} border-l ${line} w-[21%]`}>
                  Receives AI output
                </th>
                <th scope="col" className={`${th} border-l ${line} w-[23%]`}>
                  Authorizes a decision
                </th>
                <th scope="col" className={`${th} border-l ${line}`}>
                  Example boundary
                </th>
              </tr>
            </thead>
            <tbody>
              {actors.map((a) => (
                <tr key={a.actor} className={`border-t ${line} transition-colors duration-300 hover:bg-[#FAF9F5]`}>
                  <th scope="row" className={`${td} text-left font-heading font-semibold text-ink`}>
                    {a.actor}
                  </th>
                  <td className={`${td} border-l ${line} text-ink-muted`}>{a.receives}</td>
                  <td className={`${td} border-l ${line} text-ink-muted`}>{a.authorizes}</td>
                  <td className={`${td} border-l ${line} text-ink-muted`}>{a.example}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </div>
    </section>
  );
}
