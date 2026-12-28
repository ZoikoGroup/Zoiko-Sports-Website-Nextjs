"use client";

import React from "react";

interface VenueStep {
  readonly stepLabel: string;
  readonly title: string;
  readonly description: string;
  readonly owner: string;
  readonly handoffBoundary: string;
}

const VENUE_STEPS: readonly VenueStep[] = [
  {
    stepLabel: "STEP 1",
    title: "Prepare",
    description:
      "Agree the fixture and venue context and define the preparation tasks that apply to that event.",
    owner: "Venue operations lead",
    handoffBoundary: "Tasks are defined. Nothing is declared ready.",
  },
  {
    stepLabel: "STEP 2",
    title: "Verify",
    description:
      "Distinguish task completion from the evidence or review required by the responsible person.",
    owner: "Assigned check owner and authorized reviewer",
    handoffBoundary: "Completed is not the same as reviewed.",
  },
  {
    stepLabel: "STEP 3",
    title: "Escalate",
    description:
      "Surface blockers, changed dependencies and issues to the appropriate authorized people.",
    owner: "Owner or operations lead",
    handoffBoundary: "Escalation informs people. It does not decide.",
  },
  {
    stepLabel: "STEP 4",
    title: "Share",
    description:
      "Provide approved, role-scoped readiness context to organizers and participating teams.",
    owner: "Authorized venue or communications owner",
    handoffBoundary: "Only the permitted summary leaves the venue.",
  },
] as const;

export default function VenueSteps() {
  return (
    <section className="w-full bg-white py-14 text-[#1E1A3B] antialiased sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-16">
        <div className="mb-9 max-w-[760px]">
          <h2 className="text-[30px] leading-[1.14] font-bold tracking-[-0.02em] text-[#231C46] sm:text-[36px] lg:text-[40px]">
            Know what needs doing, who owns it, and what
            remains open.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {VENUE_STEPS.map((step) => (
            <div
              key={step.stepLabel}
              className="flex min-h-[268px] flex-col justify-start rounded-[14px] border border-[#3E3A58] border-t-[3px] border-t-[#1B133A] bg-[#F7F5F0] px-6 py-6 shadow-[0_1px_2px_rgba(30,26,59,0.03)]"
            >
              <div className="mb-2.5 text-[10px] font-semibold tracking-[0.12em] text-[#7D7F8E] uppercase">
                {step.stepLabel}
              </div>

              <h3 className="mb-3 text-[18.5px] leading-[1.25] font-bold tracking-[-0.01em] text-[#231C46]">
                {step.title}
              </h3>

              <p className="mb-5 text-[12px] leading-[1.58] font-normal text-[#5B5E73]">
                {step.description}
              </p>

              <p className="mb-3 text-[11.5px] leading-[1.5] font-normal text-[#4D5064]">
                <strong className="font-semibold text-[#231C46]">Owner:</strong>{" "}
                {step.owner}
              </p>

              <p className="text-[11.5px] leading-[1.5] font-normal text-[#4D5064]">
                <strong className="font-semibold text-[#231C46]">
                  Handoff boundary:
                </strong>{" "}
                {step.handoffBoundary}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
