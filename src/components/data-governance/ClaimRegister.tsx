import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { cream, divider, Label, Lead, line, Photo, sectionPad, SectionTitle, StatusPill, wrap } from "./shared";

const states = [
  {
    title: "Documented principle",
    text: "A principle is published once Product and Data Governance confirm intended design — not evidence of a released feature.",
  },
  {
    title: "Design preview",
    text: "State plainly that this is a reviewed design artifact, not a live capability or legal claim.",
  },
  {
    title: "Not published",
    text: "Keep the statement or route unlinked and gated until implementation and evidence exist.",
  },
];

const topics = [
  {
    title: "Organization, event & role scope",
    status: "Design preview",
    text: "How access is modeled across organization, event, role, record and action.",
  },
  {
    title: "Joint-record stewardship",
    status: "Design preview",
    text: "Who is responsible for a record contributed by more than one organization.",
  },
  {
    title: "Retention",
    status: "Not published",
    text: "How long operational records would be kept, and under what basis.",
  },
  {
    title: "Correction & decision history",
    status: "Design preview",
    text: "How a proposed correction, its approver and the resulting record history would relate.",
  },
  {
    title: "Human authority over decisions",
    text: "Why a record is never itself a sporting or safety authorization.",
  },
  {
    title: "Export",
    status: "Not published",
    text: "Whether and how an organization could request its records.",
  },
];

const register = [
  {
    topic: "Organization & event boundary",
    summary: "Access is designed around organization, event, role, record and action; server-side enforcement evidence is pending.",
    status: "Design preview",
  },
  {
    topic: "Joint-record stewardship",
    summary: "A contributed record is designed to keep a named steward in written scope; no platform-wide ownership default exists.",
    status: "Design preview",
  },
  {
    topic: "Retention",
    summary: "No retention period is published; any period must trace to an approved contract or notice.",
    status: "Not published",
  },
  {
    topic: "Export",
    summary: "No export capability is released; a request would be reviewed, not automated.",
    status: "Not published",
  },
  {
    topic: "Deletion",
    summary: "No deletion workflow is released; a request would be subject to legal hold and written review.",
    status: "Not published",
  },
  {
    topic: "Correction & history",
    summary: "A proposed correction model separates the requester, the authorizing person and the resulting record — implementation evidence is pending.",
    status: "Design preview",
  },
  {
    topic: "Human authority over decisions",
    summary: "A record documents a decision; it never grants sporting or safety authority on its own.",
    status: "Documented principle",
  },
  {
    topic: "Data controller / processor role",
    summary: "No single designation applies to every activity; Legal identifies the applicable role per agreement.",
    status: "Not published",
  },
  {
    topic: "Certifications & audits",
    summary: "No certification, audit outcome or compliance badge is claimed by this guide.",
    status: "Not published",
  },
];

const th = "px-4 py-4 text-left text-[10.5px] font-semibold uppercase tracking-[0.1em] text-ink/45";
const td = "px-4 py-5 align-top text-[13.5px] leading-[1.55]";

export function ClaimRegister() {
  return (
    <section className={`bg-white ${divider} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[780px]">
          <SectionTitle className="max-w-[740px]">Three claim states, applied to every lifecycle topic.</SectionTitle>
          <Lead className="mt-4">
            Before a sentence about retention, export, deletion or correction is published, it is classified. The state
            determines what can be said publicly, and what evidence has to exist behind it.
          </Lead>
        </Reveal>

        <RevealGroup className="mt-9 grid md:grid-cols-3">
          {states.map((s) => (
            <RevealItem
              key={s.title}
              className={`h-full border border-t-2 border-[#24173f] ${cream} px-5 py-6 transition-colors duration-300 hover:bg-white`}
            >
              <h3 className="font-heading text-[15px] font-semibold text-ink">{s.title}</h3>
              <p className="mt-2 text-[13px] leading-[1.6] text-ink-muted">{s.text}</p>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal className="mt-12">
          <h3 className="text-[clamp(1.2rem,1.8vw,1.4rem)] font-bold tracking-tight text-ink">
            Seven topics a governance review usually covers.
          </h3>
        </Reveal>

        <div className="mt-6 grid gap-5 lg:grid-cols-[1fr_484px]">
          <RevealGroup className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {topics.map((t) => (
              <RevealItem
                key={t.title}
                className={`flex h-full flex-col rounded-xl border ${line} ${cream} px-6 py-7 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_18px_40px_-24px_rgba(29,20,51,0.35)]`}
              >
                <div className="flex items-start justify-between gap-3">
                  <h4 className="font-heading text-[15.5px] font-semibold leading-snug text-ink">{t.title}</h4>
                  {t.status && <StatusPill>{t.status}</StatusPill>}
                </div>
                <p className="mt-2.5 text-[14px] leading-[1.6] text-ink-muted">{t.text}</p>
              </RevealItem>
            ))}
          </RevealGroup>

          {/* The photo sits centred in a cream frame, as in the design */}
          <Reveal delay={0.2} className={`flex justify-center overflow-hidden rounded-xl border ${line} ${cream}`}>
            <Photo
              src="/images/data-governance/topics-javelin-throw.webp"
              alt="A javelin thrower in a pink top drawing her arm back just before release"
              sizes="444px"
              className="aspect-[444/416] h-full w-full max-w-[444px] rounded-none"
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
