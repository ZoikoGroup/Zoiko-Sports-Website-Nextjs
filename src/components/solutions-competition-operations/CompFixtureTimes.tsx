"use client";

import React from "react";
import { Check, Circle } from "lucide-react";

interface FixtureMetadataItem {
  label: string;
  value: string;
}

const FIXTURE_METADATA: readonly FixtureMetadataItem[] = [
  {
    label: "FIXTURE IDENTITY",
    value: "Riverside Invitational (fictional)",
  },
  {
    label: "VENUE CONSTRAINT",
    value: "Entry flow at Turnstile 4",
  },
  {
    label: "REQUESTED DECISION AUTHORITY",
    value: "Competition Director",
  },
  {
    label: "REVIEWER",
    value: "Venue Operations contributes input",
  },
] as const;

export default function CompFixtureTimes() {
  return (
    <section className="w-full bg-[#F6F4EF] py-14 text-[#1E1A3B] antialiased sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
          {/* Left Column: Badge, Heading, Subcopy & Original/Requested Cards */}
          <div className="flex flex-col justify-between lg:col-span-8">
            <div className="mb-7 max-w-[660px]">
              <div className="mb-4 inline-flex items-center rounded-[5px] bg-[#F5D328] px-3 py-1 text-[9.5px] font-bold tracking-[0.1em] text-[#1D1936] uppercase">
                FICTIONAL WORKFLOW EXAMPLE — NOT LIVE EVENT DATA
              </div>

              <h2 className="mb-3.5 text-[30px] leading-[1.12] font-bold tracking-[-0.02em] text-[#231C46] sm:text-[36px] lg:text-[40px]">
                One fixture, three times that must stay
                <br />
                separate.
              </h2>

              <p className="max-w-[620px] text-[13.5px] leading-[1.6] font-normal text-[#5B5E73] sm:text-[14px]">
                The original time, the requested time and the approved time are
                separate values with their own status. The time zone is always
                stated.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {/* Original */}
              <div className="flex min-h-[196px] flex-col justify-between rounded-[14px] border border-[#E5E1D8] bg-[#FCFBF9] p-6 shadow-[0_1px_2px_rgba(30,26,59,0.02)]">
                <div>
                  <div className="mb-3 text-[10px] font-semibold tracking-[0.11em] text-[#7D7F8E] uppercase">
                    ORIGINAL
                  </div>
                  <div className="mb-3 text-[28px] leading-none font-bold tracking-[-0.02em] text-[#231C46] sm:text-[30px]">
                    12:15 PDT
                  </div>
                  <div className="mb-2.5 flex items-center gap-1.5 text-[12px] font-semibold text-[#231C46]">
                    <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#231C46]" />
                    <span>Baseline</span>
                  </div>
                </div>
                <p className="text-[12px] leading-[1.52] font-normal text-[#66697D]">
                  The agreed time before any change request.
                </p>
              </div>

              {/* Requested */}
              <div className="flex min-h-[196px] flex-col justify-between rounded-[14px] border border-[#D4E0F5] bg-[#E8EFFB] p-6 shadow-[0_1px_2px_rgba(30,26,59,0.02)]">
                <div>
                  <div className="mb-3 text-[10px] font-semibold tracking-[0.11em] text-[#67728A] uppercase">
                    REQUESTED
                  </div>
                  <div className="mb-3 text-[28px] leading-none font-bold tracking-[-0.02em] text-[#231C46] sm:text-[30px]">
                    12:25 PDT
                  </div>
                  <div className="mb-2.5 flex items-center gap-1.5 text-[12px] font-semibold text-[#231C46]">
                    <Circle className="h-3 w-3 stroke-[2.2] text-[#231C46]" />
                    <span>Pending decision</span>
                  </div>
                </div>
                <p className="text-[12px] leading-[1.52] font-normal text-[#5C6478]">
                  Proposed by an authorized requester, with a reason and
                  affected dependencies. Not final.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Approved Card + Image */}
          <div className="flex flex-col overflow-hidden rounded-[14px] border border-[#C6E5D3] bg-[#CDEBD9] shadow-[0_2px_6px_rgba(24,20,48,0.04)] lg:col-span-4">
            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <div className="mb-3 text-[10px] font-semibold tracking-[0.11em] text-[#4E6E5B] uppercase">
                  APPROVED
                </div>
                <div className="mb-3 text-[28px] leading-none font-bold tracking-[-0.02em] text-[#231C46] sm:text-[30px]">
                  12:25 PDT
                </div>
                <div className="mb-2.5 flex items-center gap-1.5 text-[12px] font-semibold text-[#231C46]">
                  <Check className="h-3.5 w-3.5 stroke-[2.5] text-[#231C46]" />
                  <span>Approved by Competition Director</span>
                </div>
              </div>
              <p className="text-[12px] leading-[1.52] font-normal text-[#4B6155]">
                Appears only after a named human authorizes it, with a
                rationale.
              </p>
            </div>

            <div className="relative h-[228px] w-full overflow-hidden bg-[#2D2B27]">
              <img
                src="/images/comp/3.png"
                alt="Infielder fielding a ground ball on the diamond"
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>
        </div>

        {/* Metadata Row */}
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {FIXTURE_METADATA.map((item) => (
            <div
              key={item.label}
              className="rounded-[10px] border border-[#E6E2D8] bg-[#FCFBF9] px-4 py-3.5 shadow-[0_1px_2px_rgba(30,26,59,0.02)]"
            >
              <div className="mb-1 text-[9.5px] font-semibold tracking-[0.1em] text-[#7D7F8E] uppercase">
                {item.label}
              </div>
              <div className="text-[12.5px] leading-[1.4] font-bold text-[#231C46]">
                {item.value}
              </div>
            </div>
          ))}
        </div>

        {/* Disclaimer Footnote */}
        <p className="mt-5 text-[11.5px] leading-[1.55] text-[#66697D]">
          <strong className="font-bold text-[#231C46]">
            Readiness is not a safety sign-off.
          </strong>{" "}
          A readiness dependency has a due point, an accountable owner, evidence
          and any blocker. It coordinates the work. It does not replace venue
          safety procedures.
        </p>
      </div>
    </section>
  );
}
