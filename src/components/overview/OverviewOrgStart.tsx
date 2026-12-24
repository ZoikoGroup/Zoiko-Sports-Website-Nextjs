"use client";

import React from "react";

interface OrgStartCard {
  readonly title: string;
  readonly description: string;
}

const ORG_START_CARDS: readonly OrgStartCard[] = [
  {
    title: "Leagues and organizers",
    description:
      "For teams running fixtures across venues and clubs who need changes to reach the right people with a clear decision behind them.",
  },
  {
    title: "Clubs",
    description:
      "For clubs that need timely, authorized updates and a clear way to acknowledge them.",
  },
  {
    title: "Venue operators",
    description:
      "For venue teams that need to know what is due, who owns it and what the organizer is allowed to see.",
  },
] as const;

export default function OverviewOrgStart() {
  return (
    <section className="w-full bg-white py-14 text-[#1E1A3B] antialiased sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-16">
        <h2 className="mb-8 text-[30px] leading-[1.15] font-bold tracking-[-0.02em] text-[#231C46] sm:text-[36px] lg:text-[40px]">
          Where each organization starts.
        </h2>

        <div className="grid grid-cols-1 gap-3.5 lg:grid-cols-3">
          {ORG_START_CARDS.map((card) => (
            <div
              key={card.title}
              className="flex min-h-[146px] flex-col justify-start rounded-[14px] border border-[#E6E2D8] bg-[#F4F2EC] px-6 py-6 shadow-[0_1px_2px_rgba(30,26,59,0.02)] sm:px-7 sm:py-7"
            >
              <h3 className="mb-2.5 text-[16px] leading-[1.3] font-bold tracking-[-0.01em] text-[#231C46]">
                {card.title}
              </h3>

              <p className="text-[12.5px] leading-[1.58] font-normal text-[#5B5E73]">
                {card.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-[14px] border border-[#3E3A58] bg-white px-6 py-6 shadow-[0_1px_2px_rgba(30,26,59,0.02)] sm:px-7 sm:py-6">
          <h3 className="mb-2 text-[15px] leading-[1.3] font-bold tracking-[-0.01em] text-[#231C46]">
            What this is not
          </h3>

          <p className="max-w-[760px] text-[12.5px] leading-[1.6] font-normal text-[#5B5E73]">
            Zoiko Sports is focused initially on event operations, not consumer
            live scores or betting. No page statement should be read as a
            venue-safety certification or an approval by an external authority.
          </p>
        </div>
      </div>
    </section>
  );
}
