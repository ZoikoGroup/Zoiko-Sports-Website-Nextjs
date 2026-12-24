"use client";

import React from "react";

interface AuthorityColumn {
  columnLabel: string;
  title: string;
  subtitle: string;
  description: string;
}

const AUTHORITY_COLUMNS: readonly AuthorityColumn[] = [
  {
    columnLabel: "COLUMN 1",
    title: "Organizer",
    subtitle: "Fixture ownership.",
    description:
      "Determines competition requirements and appoints authorized decision-makers. Decides the fixture time.",
  },
  {
    columnLabel: "COLUMN 2",
    title: "Venue",
    subtitle: "Premises readiness and local procedures.",
    description:
      "Contributes input on its own readiness and safety. Does not set the competition-wide start.",
  },
  {
    columnLabel: "COLUMN 3",
    title: "Clubs and officials",
    subtitle: "Actionable communication and acknowledgment.",
    description:
      "Receive the approved update, act on it and acknowledge it according to agreed roles.",
  },
] as const;

export default function CompDecisionAuthority() {
  return (
    <section className="w-full bg-white py-14 text-[#1E1A3B] antialiased sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-16">
        <div className="mb-9 max-w-[740px]">
          <h2 className="mb-3.5 text-[30px] leading-[1.14] font-bold tracking-[-0.02em] text-[#231C46] sm:text-[36px] lg:text-[40px]">
            A shared context does not remove decision
            authority.
          </h2>

          <p className="max-w-[720px] text-[13.5px] leading-[1.6] font-normal text-[#5B5E73] sm:text-[14px]">
            Changes are requested and reviewed by authorized people. Access must
            follow event, organization and role; Zoiko Sports does not make
            sporting or venue-safety decisions independently.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3.5 lg:grid-cols-3">
          {AUTHORITY_COLUMNS.map((col) => (
            <div
              key={col.columnLabel}
              className="flex min-h-[216px] flex-col justify-start rounded-[14px] border border-[#E6E2D8] bg-[#F7F5F0] px-7 py-7 shadow-[0_1px_2px_rgba(30,26,59,0.02)]"
            >
              <div className="mb-2.5 text-[10px] font-semibold tracking-[0.12em] text-[#7D7F8E] uppercase">
                {col.columnLabel}
              </div>

              <h3 className="mb-2.5 text-[18.5px] leading-[1.25] font-bold tracking-[-0.01em] text-[#231C46]">
                {col.title}
              </h3>

              <p className="mb-4 text-[12.5px] leading-[1.5] font-semibold text-[#231C46]">
                {col.subtitle}
              </p>

              <p className="max-w-[330px] text-[12.5px] leading-[1.58] font-normal text-[#66697D]">
                {col.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
