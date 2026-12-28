"use client";

import React from "react";

interface AccountabilityRow {
  readonly task: string;
  readonly accountableParty: string;
  readonly requiredHandoff: string;
  readonly evidenceBoundary: string;
}

const ACCOUNTABILITY_ROWS: readonly AccountabilityRow[] = [
  {
    task: "Define fixture",
    accountableParty: "Competition organizer",
    requiredHandoff: "Fixture ID, venue and agreed time baseline.",
    evidenceBoundary:
      "Scheduling data model is evidence-gated if advertised as software.",
  },
  {
    task: "Confirm venue dependencies",
    accountableParty: "Venue operations + organizer",
    requiredHandoff: "Access plan, staffing/check owners, due milestones.",
    evidenceBoundary: "Readiness is evidence-gated. No safety certification.",
  },
  {
    task: "Coordinate clubs / officials",
    accountableParty: "Organizer; recipients remain accountable for actions",
    requiredHandoff:
      "Recipient list, purpose, change status and any required acknowledgment.",
    evidenceBoundary:
      "Access policy and notification-status claims are evidence-gated.",
  },
  {
    task: "Propose schedule change",
    accountableParty: "Authorized requester",
    requiredHandoff:
      "Current vs proposed time, reason and affected dependencies.",
    evidenceBoundary: "Only described as live when the capability is verified.",
  },
  {
    task: "Authorize change",
    accountableParty: "Designated competition decision-maker",
    requiredHandoff:
      "Accept or reject, plus authority, time, reason and evidence.",
    evidenceBoundary:
      "The system may record a decision. It does not self-authorize.",
  },
  {
    task: "Publish approved update",
    accountableParty: "Authorized communications role",
    requiredHandoff: "Correct effective time, audience and outstanding action.",
    evidenceBoundary:
      "Delivery and acknowledgment are described only with release evidence.",
  },
  {
    task: "Handle event-day impact",
    accountableParty: "Assigned venue/event team",
    requiredHandoff: "Issue record and impact linked to the proposed decision.",
    evidenceBoundary: "Issue restoration alone is not fixture approval.",
  },
  {
    task: "Review event record",
    accountableParty: "Permitted role/organization",
    requiredHandoff:
      "Source and correction chronology with appropriate retention.",
    evidenceBoundary: "No blanket access. Scoped by role and organization.",
  },
] as const;

export default function CompAccountabilityTable() {
  return (
    <section className="w-full bg-white py-14 text-[#1E1A3B] antialiased sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-16">
        <div className="mb-8 max-w-[760px]">
          <h2 className="mb-2.5 text-[28px] leading-[1.18] font-bold tracking-[-0.02em] text-[#231C46] sm:text-[34px] lg:text-[36px]">
            Who is accountable for each task.
          </h2>

          <p className="text-[13px] leading-[1.58] font-normal text-[#5B5E73] sm:text-[13.5px]">
            Each task has an accountable party and a required handoff. Product
            behavior is shown as the intended model, not as evidence of a
            released capability.
          </p>
        </div>

        <div className="overflow-x-auto rounded-[12px] border border-[#E6E2D8] shadow-[0_1px_2px_rgba(30,26,59,0.03)]">
          <table className="w-full min-w-[780px] border-collapse text-left">
            <thead>
              <tr className="bg-[#1C1233] text-white">
                <th
                  scope="col"
                  className="w-[18%] px-5 py-3.5 text-[9.5px] font-semibold tracking-[0.11em] uppercase"
                >
                  TASK
                </th>
                <th
                  scope="col"
                  className="w-[22%] px-5 py-3.5 text-[9.5px] font-semibold tracking-[0.11em] uppercase"
                >
                  ACCOUNTABLE PARTY
                </th>
                <th
                  scope="col"
                  className="w-[30%] px-5 py-3.5 text-[9.5px] font-semibold tracking-[0.11em] uppercase"
                >
                  REQUIRED HANDOFF
                </th>
                <th
                  scope="col"
                  className="w-[30%] px-5 py-3.5 text-[9.5px] font-semibold tracking-[0.11em] uppercase"
                >
                  EVIDENCE / PRODUCT BOUNDARY
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ECE8DF]">
              {ACCOUNTABILITY_ROWS.map((row, idx) => (
                <tr
                  key={row.task}
                  className={idx % 2 === 1 ? "bg-[#F7F5F0]" : "bg-white"}
                >
                  <td className="px-5 py-4 align-top text-[12px] leading-[1.45] font-bold text-[#231C46]">
                    {row.task}
                  </td>
                  <td className="px-5 py-4 align-top text-[12px] leading-[1.45] font-normal text-[#3F4256]">
                    {row.accountableParty}
                  </td>
                  <td className="px-5 py-4 align-top text-[12px] leading-[1.45] font-normal text-[#4D5064]">
                    {row.requiredHandoff}
                  </td>
                  <td className="px-5 py-4 align-top text-[12px] leading-[1.45] font-normal text-[#4D5064]">
                    {row.evidenceBoundary}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
