"use client";

import React from "react";

interface DeliveryPhase {
  phase: string;
  title: string;
  description: string;
}

interface RoleResponsibility {
  role: string;
  description: string;
}

const DELIVERY_PHASES: readonly DeliveryPhase[] = [
  {
    phase: "PHASE 1",
    title: "Plan",
    description:
      "Set competition context, venue assignment and responsible organizations.",
  },
  {
    phase: "PHASE 2",
    title: "Prepare",
    description:
      "Identify readiness dependencies, their owners, due points and decision requirements.",
  },
  {
    phase: "PHASE 3",
    title: "Coordinate",
    description:
      "When a disruption occurs, keep the issue, requested change and authorized decision distinct.",
  },
  {
    phase: "PHASE 4",
    title: "Review",
    description:
      "Preserve an attributable account of changes, acknowledgments and follow-up, where supported.",
  },
] as const;

const ROLE_RESPONSIBILITIES: readonly RoleResponsibility[] = [
  {
    role: "Organizer",
    description:
      "The organizer determines competition requirements and appoints authorized sporting decision-makers.",
  },
  {
    role: "Venue",
    description:
      "The venue is responsible for its own operational readiness, local procedures and applicable safety decisions.",
  },
  {
    role: "Clubs and participants",
    description:
      "Clubs and event participants receive and act on updates according to agreed roles and communication responsibilities.",
  },
] as const;

export default function CompDeliveryPhases() {
  return (
    <section className="w-full bg-white py-14 text-[#1E1A3B] antialiased sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-16">
        <h2 className="mb-8 max-w-[680px] text-[30px] leading-[1.14] font-bold tracking-[-0.02em] text-[#231C46] sm:text-[36px] lg:text-[40px]">
          From fixture plan to accountable event
          <br />
          delivery.
        </h2>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {DELIVERY_PHASES.map((item) => (
            <div
              key={item.phase}
              className="flex min-h-[168px] flex-col justify-start rounded-[14px] border border-[#3E3A58] border-t-[2.5px] border-t-[#1B133A] bg-[#F7F5F0] px-6 py-6 shadow-[0_1px_2px_rgba(30,26,59,0.03)]"
            >
              <div className="mb-2.5 text-[10px] font-semibold tracking-[0.12em] text-[#7D7F8E] uppercase">
                {item.phase}
              </div>
              <h3 className="mb-2.5 text-[17.5px] leading-[1.25] font-bold tracking-[-0.01em] text-[#231C46]">
                {item.title}
              </h3>
              <p className="text-[12.5px] leading-[1.55] font-normal text-[#5B5E73]">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-9">
          <div className="mb-3.5 text-[10.5px] font-semibold tracking-[0.12em] text-[#6D6F80] uppercase">
            WHO DOES WHAT
          </div>

          <div className="grid grid-cols-1 gap-3.5 lg:grid-cols-3">
            {ROLE_RESPONSIBILITIES.map((item) => (
              <div
                key={item.role}
                className="flex min-h-[112px] flex-col justify-start rounded-[11px] border border-[#E6E2D8] px-6 py-5 shadow-[0_1px_2px_rgba(30,26,59,0.02)]"
              >
                <h3 className="mb-1.5 text-[13.5px] leading-[1.35] font-bold text-[#231C46]">
                  {item.role}
                </h3>
                <p className="text-[12px] leading-[1.55] font-normal text-[#66697D]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
