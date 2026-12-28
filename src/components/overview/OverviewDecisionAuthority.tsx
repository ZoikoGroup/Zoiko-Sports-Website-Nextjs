"use client";

import React from "react";

interface AuthorityColumn {
  readonly columnLabel: string;
  readonly title: string;
  readonly ownership: string;
  readonly transferPoint: string;
}

const AUTHORITY_COLUMNS: readonly AuthorityColumn[] = [
  {
    columnLabel: "COLUMN 1",
    title: "Organizer",
    ownership: "Owns competition rules, fixtures and sporting decisions.",
    transferPoint: "Hands approved changes to the venue and clubs.",
  },
  {
    columnLabel: "COLUMN 2",
    title: "Venue",
    ownership:
      "Owns premises readiness, local procedures and safety decisions.",
    transferPoint: "Hands approved readiness status to the organizer.",
  },
  {
    columnLabel: "COLUMN 3",
    title: "Clubs and officials",
    ownership: "Own acting on updates and acknowledging them.",
    transferPoint: "Hands acknowledgments back to the organizer.",
  },
] as const;

export default function OverviewDecisionAuthority() {
  return (
    <section className="w-full bg-white py-14 text-[#1E1A3B] antialiased sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-16">
        <div className="mb-9 max-w-[760px]">
          <h2 className="mb-3 text-[30px] leading-[1.15] font-bold tracking-[-0.02em] text-[#231C46] sm:text-[36px] lg:text-[40px]">
            Share the context. Keep the decision authority.
          </h2>

          <p className="max-w-[720px] text-[13.5px] leading-[1.6] font-normal text-[#5B5E73] sm:text-[14px]">
            Participating organizations retain their responsibilities. Access
            follows the authorized organization, role and event; the product is
            not an independent sporting or venue-safety authority.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3.5 lg:grid-cols-3">
          {AUTHORITY_COLUMNS.map((col) => (
            <div
              key={col.columnLabel}
              className="flex min-h-[196px] flex-col justify-start rounded-[14px] border border-[#E6E2D8] bg-[#F7F5F0] px-7 py-7 shadow-[0_1px_2px_rgba(30,26,59,0.02)]"
            >
              <div className="mb-2.5 text-[10px] font-semibold tracking-[0.12em] text-[#7D7F8E] uppercase">
                {col.columnLabel}
              </div>

              <h3 className="mb-3 text-[18.5px] leading-[1.25] font-bold tracking-[-0.01em] text-[#231C46]">
                {col.title}
              </h3>

              <p className="mb-3.5 text-[12.5px] leading-[1.52] font-semibold text-[#231C46]">
                {col.ownership}
              </p>

              <p className="text-[12px] leading-[1.55] font-normal text-[#5B5E73]">
                <strong className="font-semibold text-[#3F4256]">
                  Transfer point:
                </strong>{" "}
                {col.transferPoint}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-5 rounded-[8px] border-l-[3.5px] border-l-[#FFD60A] bg-[#FCF4D6] px-5 py-4">
          <p className="text-[12px] leading-[1.58] font-semibold text-[#231C46] sm:text-[12.5px]">
            Text equivalent of the boundary diagram: three organizations, each
            with a closed boundary. They exchange approved, scoped facts.
            <br className="hidden sm:inline" /> They do not pool data.
          </p>
        </div>
      </div>
    </section>
  );
}
