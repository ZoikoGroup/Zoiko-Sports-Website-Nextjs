"use client";

import React from "react";

interface OverviewPhase {
  readonly phase: string;
  readonly title: string;
  readonly owner: string;
  readonly description: string;
}

const OVERVIEW_PHASES: readonly OverviewPhase[] = [
  {
    phase: "PHASE 1",
    title: "Plan",
    owner: "Organizer",
    description:
      "Set the competition context and the responsible organizations.",
  },
  {
    phase: "PHASE 2",
    title: "Prepare",
    owner: "Venue and clubs",
    description: "Identify readiness dependencies, owners and due points.",
  },
  {
    phase: "PHASE 3",
    title: "Coordinate",
    owner: "Event teams",
    description:
      "When something changes, keep the issue, request and decision distinct.",
  },
  {
    phase: "PHASE 4",
    title: "Review",
    owner: "Authorized record owners",
    description:
      "Keep an attributable account of changes and follow-up, where supported.",
  },
] as const;

export default function OverviewPhases() {
  return (
    <section className="w-full bg-[#F6F4EF] py-14 text-[#1E1A3B] antialiased sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-16">
        <div className="mb-8 max-w-[680px]">
          <h2 className="mb-2.5 text-[30px] leading-[1.15] font-bold tracking-[-0.02em] text-[#231C46] sm:text-[36px] lg:text-[40px]">
            From plan to record, in order.
          </h2>

          <p className="text-[13.5px] leading-[1.58] font-normal text-[#5B5E73] sm:text-[14px]">
            A linear sequence of four phases. No step implies a
            system-controlled approval.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {OVERVIEW_PHASES.map((item) => (
            <div
              key={item.phase}
              className="flex min-h-[192px] flex-col justify-start rounded-[14px] border border-[#3E3A58] border-t-[3px] border-t-[#1B133A] bg-white px-6 py-6 shadow-[0_1px_2px_rgba(30,26,59,0.03)]"
            >
              <div className="mb-2.5 text-[10px] font-semibold tracking-[0.12em] text-[#7D7F8E] uppercase">
                {item.phase}
              </div>

              <h3 className="mb-2.5 text-[18px] leading-[1.25] font-bold tracking-[-0.01em] text-[#231C46]">
                {item.title}
              </h3>

              <div className="mb-3 text-[12.5px] leading-[1.4] font-semibold text-[#231C46]">
                {item.owner}
              </div>

              <p className="text-[12px] leading-[1.55] font-normal text-[#5B5E73]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
