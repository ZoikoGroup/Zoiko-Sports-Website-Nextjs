"use client";

import React from "react";

interface SafetyColumn {
  readonly eyebrow: string;
  readonly title: string;
  readonly lead: string;
  readonly description: string;
}

const SAFETY_COLUMNS: readonly SafetyColumn[] = [
  {
    eyebrow: "VENUE OPERATIONS",
    title: "Operational checks",
    lead: "Owns the operational preparation checks.",
    description: "Plans, assigns and tracks the checks for its premises.",
  },
  {
    eyebrow: "SAFETY OFFICERS",
    title: "Statutory duties",
    lead: "Authorized safety officers handle real statutory duties.",
    description:
      "Inspections and approvals follow applicable requirements and stay outside the product.",
  },
  {
    eyebrow: "ORGANIZER",
    title: "Competition decisions",
    lead: "Owns competition and fixture decisions.",
    description:
      "Decides the fixture and its timing. Does not approve venue safety by viewing a shared status.",
  },
] as const;

export default function VenueSafetyDecision() {
  return (
    <section className="w-full bg-white py-14 text-[#1E1A3B] antialiased sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-16">
        <div className="mb-9 max-w-[740px]">
          <h2 className="mb-3.5 text-[30px] leading-[1.14] font-bold tracking-[-0.02em] text-[#231C46] sm:text-[36px] lg:text-[40px]">
            A readiness record does not replace a safety decision.
          </h2>

          <p className="max-w-[700px] text-[13.5px] leading-[1.6] font-normal text-[#5B5E73] sm:text-[14px]">
            Venue staff and authorized safety personnel remain responsible for
            required inspections, procedures and approvals. Competition
            organizers retain their own sporting decision authority. Zoiko
            Sports does not independently certify venue safety or approve event
            go/no-go decisions.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3.5 lg:grid-cols-3">
          {SAFETY_COLUMNS.map((col) => (
            <div
              key={col.eyebrow}
              className="flex min-h-[196px] flex-col justify-start rounded-[14px] border border-[#E6E2D8] bg-white px-7 py-7 shadow-[0_1px_2px_rgba(30,26,59,0.02)]"
            >
              <div className="mb-2.5 text-[10px] font-semibold tracking-[0.12em] text-[#7D7F8E] uppercase">
                {col.eyebrow}
              </div>

              <h3 className="mb-3 text-[18.5px] leading-[1.25] font-bold tracking-[-0.01em] text-[#231C46]">
                {col.title}
              </h3>

              <p className="mb-3 text-[12.5px] leading-[1.52] font-semibold text-[#231C46]">
                {col.lead}
              </p>

              <p className="text-[12px] leading-[1.55] font-normal text-[#5B5E73]">
                {col.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-5 rounded-[8px] border-l-[3.5px] border-l-[#FFD60A] bg-[#FCF4D6] px-5 py-4">
          <p className="text-[12px] leading-[1.58] font-semibold text-[#231C46] sm:text-[12.5px]">
            An operational check is not an inspector sign-off. An inspector
            sign-off is not an organizer&apos;s fixture approval. None of the
            three is
            <br className="hidden sm:inline" /> delegated to software.
          </p>
        </div>
      </div>
    </section>
  );
}
