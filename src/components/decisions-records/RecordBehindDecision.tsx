import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { altBg, divider, Lead, line, sectionPad, SectionTitle, wrap } from "./shared";

const provenanceRows = [
  { term: "RECORD VERSION", detail: "Revision 1 (original), later superseded by Revision 2" },
  { term: "EVENT REFERENCE", detail: "Riverside Invitational · start-time change" },
  { term: "DATA OWNER", detail: "The organizing body, under its agreement. Not shown publicly." },
  { term: "ORIGIN", detail: "Entered by the Competition Director’s office" },
  { term: "CAPTURED", detail: "12:15 PDT, event-local time" },
  { term: "EVIDENCE", detail: "A reference to the request and the review note" },
  { term: "IF EVIDENCE IS MISSING", detail: "The record says so. It does not imply an attachment exists." },
];

const accessRoles = [
  {
    role: "Competition organizer",
    visibility: "Sees the decision, its basis and the history for its own event.",
    authority: "May approve timing changes",
  },
  {
    role: "Venue operator",
    visibility: "Sees what affects the venue and its own requests.",
    authority: "Raises requests; approves venue matters",
  },
  {
    role: "Clubs",
    visibility: "See the effective change and their own acknowledgment.",
    authority: "Acknowledge; do not approve",
  },
  {
    role: "Reviewer or governance role",
    visibility: "May flag a correction request if permitted.",
    authority: "No approval authority by default",
  },
];

const corrections = [
  {
    label: "ORIGINAL",
    title: "Revision 1 recorded",
    text: "The start-time decision is recorded as entered at 12:15.",
  },
  {
    label: "AFTER THE EVENT",
    title: "Correction requested",
    text: "A reviewer notices an incorrectly entered detail and asks for a correction, giving a reason.",
  },
  {
    label: "CORRECTION",
    title: "Revision 2 supersedes Revision 1",
    text: "The correction is attributed to who made it and why. Revision 1 is preserved, not erased.",
  },
];

export function RecordBehindDecision() {
  return (
    <section className={`${divider} border-b ${line} bg-white ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[780px]">
          <SectionTitle>The record behind the decision.</SectionTitle>
          <Lead className="mt-3.5">
            A record links the decision to its source, its version and who is allowed to see it. Corrections are added,
            not silently written over the original.
          </Lead>
        </Reveal>

        <div className="mt-8 grid gap-2.5 lg:grid-cols-2 lg:items-start">
          <Reveal className={`overflow-hidden rounded-2xl border ${line} ${altBg}`}>
            <div className="bg-[#24163A] px-[22px] py-3.5">
              <h3 className="text-[13px] font-extrabold uppercase tracking-[0.077em] text-[#FDCF24]">
                RECORD SOURCE, VERSION AND CORRECTIONS
              </h3>
            </div>
            <dl>
              {provenanceRows.map((row) => (
                <div
                  key={row.term}
                  className="grid gap-2 border-t border-[#ECE8E0] px-[22px] py-3 sm:grid-cols-[150px_1fr] sm:items-start sm:gap-3.5"
                >
                  <dt className="text-[12px] font-bold uppercase tracking-[0.033em] text-[#5D5670]">{row.term}</dt>
                  <dd className="text-[14.5px] leading-[1.45] text-[#24163A]">{row.detail}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={0.08} className={`overflow-hidden rounded-2xl border ${line} ${altBg}`}>
            <div className="bg-[#24163A] px-[22px] py-3.5">
              <h3 className="text-[13px] font-extrabold uppercase tracking-[0.077em] text-[#FDCF24]">
                WHO SEES THIS, AND WHO CAN APPROVE
              </h3>
            </div>
            <ul>
              {accessRoles.map((item) => (
                <li key={item.role} className="border-t border-[#ECE8E0] px-[22px] py-3.5">
                  <p className="font-heading text-[14.5px] font-extrabold text-[#24163A]">{item.role}</p>
                  <p className="mt-1 text-[13.5px] leading-[1.5] text-[#4A4458]">{item.visibility}</p>
                  <p className="mt-1 text-[12.5px] font-bold text-[#4A3A66]">{item.authority}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <div className="mt-8">
          <Reveal>
            <h3 className="font-heading text-[20px] font-extrabold text-[#24163A]">Correction history</h3>
          </Reveal>

          <RevealGroup className="mt-4 grid gap-2.5 lg:grid-cols-3">
            {corrections.map((c) => (
              <RevealItem key={c.label} className={`rounded-[14px] border ${line} ${altBg} p-[21px]`}>
                <p className="text-[12px] font-extrabold uppercase tracking-[0.05em] text-[#4A3A66]">{c.label}</p>
                <h4 className="mt-1.5 font-heading text-[15.5px] font-extrabold text-[#24163A]">{c.title}</h4>
                <p className="mt-1.5 text-[13.5px] leading-[1.5] text-[#4A4458]">{c.text}</p>
              </RevealItem>
            ))}
          </RevealGroup>

          <Reveal>
            <p className="mt-4 text-[13px] text-[#5D5670]">
              The earlier version stays available according to governance rules, with a visible correction marker.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
