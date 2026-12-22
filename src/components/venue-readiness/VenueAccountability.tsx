"use client";

import React from "react";

interface AccountabilityRow {
  readonly task: string;
  readonly owner: string;
  readonly handoff: string;
  readonly limitGate: string;
}

interface RoleBenefitCard {
  readonly role: string;
  readonly summary: string;
  readonly remainsResponsibleFor: string;
}

const ACCOUNTABILITY_ROWS: readonly AccountabilityRow[] = [
  {
    task: "Define fixture requirements",
    owner: "Competition organizer",
    handoff: "Venue, agreed fixture time, access/operational requirements.",
    limitGate: "No venue safety approval.",
  },
  {
    task: "Plan venue checks",
    owner: "Venue operations lead",
    handoff: "Check IDs, owners, due points and prerequisites.",
    limitGate: "Described as implemented only with verified release evidence.",
  },
  {
    task: "Perform local safety duty",
    owner: "Authorized competent venue staff",
    handoff: "Evidence under real policy and local requirements.",
    limitGate: "Legal authority is external to the product.",
  },
  {
    task: "Submit evidence",
    owner: "Assigned check owner",
    handoff: "Evidence source, time, version and appropriate reviewer.",
    limitGate: "Document access permissions are evidence-gated.",
  },
  {
    task: "Review evidence",
    owner: "Authorized reviewer",
    handoff:
      "Accepted, rejected or needs more information, recorded distinctly.",
    limitGate: "Approval history is not marketed without evidence.",
  },
  {
    task: "Escalate blocked item",
    owner: "Owner / operations lead",
    handoff: "Blocker, affected event, assigned response and due point.",
    limitGate: "Incident workflow is not claimed without evidence.",
  },
  {
    task: "Share organizer status",
    owner: "Authorized venue/communications owner",
    handoff:
      "Permitted scope, as-of time, unresolved issues, redacted support.",
    limitGate: "Delivery claims need notification evidence.",
  },
  {
    task: "Respond to fixture change",
    owner: "Venue operations + organizer",
    handoff: "Re-evaluate checks tied to access, staffing and timing.",
    limitGate: "Organizer authority is retained.",
  },
  {
    task: "Close readiness cycle",
    owner: "Relevant venue and organizer authorities",
    handoff: "Owner signoffs per applicable procedures, unresolved follow-ups.",
    limitGate: "No automatic event clearance.",
  },
] as const;

const ROLE_CARDS: readonly RoleBenefitCard[] = [
  {
    role: "Venue operations",
    summary: "One list of checks, owners and due points for the event.",
    remainsResponsibleFor:
      "Its own operational readiness and local procedures.",
  },
  {
    role: "Safety personnel",
    summary: "A clear record of what is open and who is assigned.",
    remainsResponsibleFor: "Inspections, procedures and statutory approvals.",
  },
  {
    role: "Organizer",
    summary: "An approved status summary, without private evidence.",
    remainsResponsibleFor: "Competition and fixture decisions.",
  },
  {
    role: "Clubs",
    summary: "Authorized updates when timing or access changes.",
    remainsResponsibleFor: "Acting on updates under agreed roles.",
  },
] as const;

export default function VenueAccountability() {
  return (
    <section className="w-full bg-[#F6F4EF] py-14 text-[#1E1A3B] antialiased sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <div className="mb-8 max-w-[740px]">
          <h2 className="mb-2.5 text-[30px] leading-[1.15] font-bold tracking-[-0.02em] text-[#231C46] sm:text-[36px] lg:text-[40px]">
            Who is accountable for each task.
          </h2>

          <p className="max-w-[680px] text-[13px] leading-[1.58] font-normal text-[#5B5E73] sm:text-[13.5px]">
            Each task has an accountable owner and a required handoff. Product
            behavior is the intended model, not a released capability.
          </p>
        </div>

        {/* Grid-based Accountability Table (No legacy <table> tags) */}
        <div className="overflow-x-auto rounded-[12px] border border-[#E6E2D8] bg-white shadow-[0_1px_3px_rgba(30,26,59,0.03)]">
          <div className="min-w-[820px]">
            {/* Header Row */}
            <div className="grid grid-cols-12 gap-4 bg-[#231C46] px-6 py-3.5 text-[10px] font-semibold tracking-[0.12em] text-white uppercase">
              <div className="col-span-2">TASK</div>
              <div className="col-span-3">ACCOUNTABLE OWNER</div>
              <div className="col-span-4">REQUIRED HANDOFF</div>
              <div className="col-span-3">LIMIT / GATE</div>
            </div>

            {/* Body Rows */}
            <div className="divide-y divide-[#ECE9E1]">
              {ACCOUNTABILITY_ROWS.map((row, index) => (
                <div
                  key={row.task}
                  className={`grid grid-cols-12 items-start gap-4 px-6 py-4 text-[12px] leading-[1.5] ${
                    index % 2 === 1 ? "bg-[#FAFAF7]" : "bg-white"
                  }`}
                >
                  <div className="col-span-2 font-bold text-[#231C46]">
                    {row.task}
                  </div>
                  <div className="col-span-3 text-[#4D5064]">{row.owner}</div>
                  <div className="col-span-4 text-[#4D5064]">{row.handoff}</div>
                  <div className="col-span-3 text-[#5B5E73]">
                    {row.limitGate}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Section: What each role gets from it */}
        <div className="mt-14">
          <h3 className="mb-6 text-[26px] leading-[1.15] font-bold tracking-[-0.02em] text-[#231C46] sm:text-[30px] lg:text-[34px]">
            What each role gets from it.
          </h3>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {ROLE_CARDS.map((card) => (
              <div
                key={card.role}
                className="flex min-h-[156px] flex-col justify-start rounded-[14px] border border-[#E6E2D8] bg-white px-6 py-6 shadow-[0_1px_2px_rgba(30,26,59,0.02)]"
              >
                <h4 className="mb-2.5 text-[15px] leading-[1.3] font-bold tracking-[-0.01em] text-[#231C46]">
                  {card.role}
                </h4>

                <p className="mb-3.5 text-[12px] leading-[1.55] font-normal text-[#5B5E73]">
                  {card.summary}
                </p>

                <p className="text-[11.5px] leading-[1.5] font-normal text-[#4D5064]">
                  <strong className="font-semibold text-[#231C46]">
                    Remains responsible for:
                  </strong>{" "}
                  {card.remainsResponsibleFor}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 max-w-[780px] rounded-[8px] border-l-[3.5px] border-l-[#FFD60A] bg-[#FCF4D6] px-5 py-4">
            <p className="text-[12px] leading-[1.58] font-semibold text-[#231C46] sm:text-[12.5px]">
              This page describes a proposed coordination model. Actual
              availability, markets, integrations and operational support
              require separately verified evidence.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
