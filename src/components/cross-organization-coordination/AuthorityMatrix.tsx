import { Reveal } from "@/components/ui/Reveal";
import { divider, Lead, line, sectionPad, SectionTitle, wrap } from "./shared";

const rows = [
  {
    actor: "Competition director",
    scope: "Own events",
    allowed: "View, request, authorize a competition change",
    denial: "No access outside the approved organizer and event context",
  },
  {
    actor: "Competition operations staff",
    scope: "Assigned events",
    allowed: "View, submit requests, coordinate outcomes",
    denial: "Cannot approve unless delegated explicitly",
  },
  {
    actor: "Venue operations lead",
    scope: "Participating venue",
    allowed: "View shared event facts, contribute venue readiness, acknowledge",
    denial: "Cannot change the competition-wide approved start",
  },
  {
    actor: "Venue contractor",
    scope: "Explicit delegated tasks",
    allowed: "View only assigned, scoped work; submit agreed evidence",
    denial: "Cannot browse unrelated organizer or venue records",
  },
  {
    actor: "Club operations lead",
    scope: "Participating club",
    allowed: "View approved shared facts, acknowledge, request clarification",
    denial: "No access to private venue evidence or other clubs’ data",
  },
  {
    actor: "Officials coordinator",
    scope: "Scoped appointments",
    allowed: "View confirmed briefing and appointment-relevant facts",
    denial: "No cross-event or unrelated participant data",
  },
  {
    actor: "Platform support",
    scope: "Separate approved support case",
    allowed: "Minimum justified access, audited and time-limited",
    denial: "Never automatically bypasses organization policy",
  },
  {
    actor: "Anonymous visitor",
    scope: "Public marketing only",
    allowed: "View a clearly fictional story",
    denial: "No operational console or privileged event data",
  },
];

export function AuthorityMatrix() {
  return (
    <section className={`${divider} border-b ${line} bg-white ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[780px]">
          <SectionTitle>Authority matrix.</SectionTitle>
          <Lead className="mt-3.5">
            A proposed matrix for product and security validation. It is not evidence of implemented policy.
          </Lead>
        </Reveal>

        <Reveal delay={0.08} className={`mt-7 overflow-x-auto rounded-[14px] border ${line} bg-white`}>
          <table className="w-full min-w-[820px] border-collapse text-left">
            <thead className="bg-[#24163A] text-[#F6F5F0]">
              <tr>
                <th scope="col" className="w-[17%] px-[18px] py-3.5 text-[12px] font-bold uppercase tracking-[0.067em]">
                  ACTOR
                </th>
                <th scope="col" className="w-[19%] px-[18px] py-3.5 text-[12px] font-bold uppercase tracking-[0.067em]">
                  POLICY SCOPE
                </th>
                <th scope="col" className="w-[33%] px-[18px] py-3.5 text-[12px] font-bold uppercase tracking-[0.067em]">
                  ILLUSTRATIVE ALLOWED ACTION
                </th>
                <th scope="col" className="w-[31%] px-[18px] py-3.5 text-[12px] font-bold uppercase tracking-[0.067em]">
                  EXPLICIT DENIAL OR LIMIT
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={r.actor} className={`border-t border-[#ECE8E0] ${i % 2 === 1 ? "bg-[#FAF9F5]" : "bg-white"}`}>
                  <th scope="row" className="px-[18px] py-4 text-[14px] font-extrabold leading-[1.5] text-[#24163A]">
                    {r.actor}
                  </th>
                  <td className="px-[18px] py-4 text-[14px] leading-[1.5] text-[#24163A]">{r.scope}</td>
                  <td className="px-[18px] py-4 text-[14px] leading-[1.5] text-[#24163A]">{r.allowed}</td>
                  <td className="px-[18px] py-4 text-[14px] leading-[1.5] text-[#4A4458]">{r.denial}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </div>
    </section>
  );
}
