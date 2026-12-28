"use client";

import React from "react";

interface PrepCard {
  readonly title: string;
  readonly description: string;
  readonly improvementLabel: string;
  readonly improvementText: string;
}

const LEFT_CARD: PrepCard = {
  title: "Checks live in disconnected lists",
  description:
    "Access, stewarding, communications and equipment checks sit in different documents, owned by different people.",
  improvementLabel: "PROPOSED IMPROVEMENT",
  improvementText:
    "One event-specific list of checks, each with a named owner and due point.",
};

const RIGHT_CARD: PrepCard = {
  title: "The organizer needs only authorized status",
  description:
    "Organizers need a clear summary, not the venue’s internal evidence.",
  improvementLabel: "PROPOSED IMPROVEMENT",
  improvementText:
    "An approved, role-scoped summary with private evidence kept private.",
};

export default function VenuePreparation() {
  return (
    <section className="w-full bg-[#F6F4EF] py-14 text-[#1E1A3B] antialiased sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-16">
        <div className="mb-9 max-w-[740px]">
          <h2 className="mb-3.5 text-[30px] leading-[1.14] font-bold tracking-[-0.02em] text-[#231C46] sm:text-[36px] lg:text-[40px]">
            Preparation changes when the fixture plan
            <br />
            changes.
          </h2>

          <p className="max-w-[700px] text-[13.5px] leading-[1.6] font-normal text-[#5B5E73] sm:text-[14px]">
            Venue access, stewarding, communications and equipment checks may
            depend on a fixture time and on people in several teams.
            Coordination becomes difficult when owners, evidence and unresolved
            blockers live in different systems.
          </p>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-4 lg:grid-cols-3">
          {/* Left Card */}
          <div className="flex flex-col justify-between rounded-[14px] border border-[#E6E2D8] bg-white p-6 shadow-[0_1px_2px_rgba(30,26,59,0.02)] sm:p-7">
            <div>
              <h3 className="mb-3 text-[16px] leading-[1.3] font-bold tracking-[-0.01em] text-[#231C46]">
                {LEFT_CARD.title}
              </h3>

              <p className="mb-6 text-[12.5px] leading-[1.58] font-normal text-[#5B5E73]">
                {LEFT_CARD.description}
              </p>
            </div>

            <div className="rounded-[10px] bg-[#F1EEF8] px-4 py-3.5">
              <div className="mb-1.5 text-[9.5px] font-semibold tracking-[0.12em] text-[#4C446B] uppercase">
                {LEFT_CARD.improvementLabel}
              </div>
              <p className="text-[12px] leading-[1.5] font-medium text-[#231C46]">
                {LEFT_CARD.improvementText}
              </p>
            </div>
          </div>

          {/* Center Image */}
          <div className="relative min-h-[240px] w-full overflow-hidden rounded-[14px] bg-[#E8E6E0] shadow-[0_10px_28px_rgba(24,20,48,0.06)]">
            <img
              src="/images/venue/2.png"
              alt="Rugby player running with the ball during a match"
              className="h-full w-full object-cover object-center"
            />
          </div>

          {/* Right Card */}
          <div className="flex flex-col justify-between rounded-[14px] border border-[#E6E2D8] bg-white p-6 shadow-[0_1px_2px_rgba(30,26,59,0.02)] sm:p-7">
            <div>
              <h3 className="mb-3 text-[16px] leading-[1.3] font-bold tracking-[-0.01em] text-[#231C46]">
                {RIGHT_CARD.title}
              </h3>

              <p className="mb-6 text-[12.5px] leading-[1.58] font-normal text-[#5B5E73]">
                {RIGHT_CARD.description}
              </p>
            </div>

            <div className="rounded-[10px] bg-[#F1EEF8] px-4 py-3.5">
              <div className="mb-1.5 text-[9.5px] font-semibold tracking-[0.12em] text-[#4C446B] uppercase">
                {RIGHT_CARD.improvementLabel}
              </div>
              <p className="text-[12px] leading-[1.5] font-medium text-[#231C46]">
                {RIGHT_CARD.improvementText}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
