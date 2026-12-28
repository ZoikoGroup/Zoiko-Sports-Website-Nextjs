"use client";

import React from "react";

interface ChallengeCard {
  readonly title: string;
  readonly description: string;
}

const CHALLENGE_CARDS: readonly ChallengeCard[] = [
  {
    title: "Schedule changes reach the venue late",
    description:
      "A new time is agreed in one place, and the venue works from the old one.",
  },
  {
    title: "Checks go missing an owner",
    description:
      "Preparation tasks exist, but nobody is sure who is accountable or when each is due.",
  },
  {
    title: "Event-day updates lack a documented decision",
    description:
      "A change is announced, and afterward nobody can show who authorized it.",
  },
] as const;

export default function OverviewChallenges() {
  return (
    <section className="w-full bg-[#F6F4EF] py-14 text-[#1E1A3B] antialiased sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-16">
        <div className="mb-9 max-w-[760px]">
          <h2 className="mb-3.5 text-[30px] leading-[1.14] font-bold tracking-[-0.02em] text-[#231C46] sm:text-[36px] lg:text-[40px]">
            One event. Several organizations. Different
            <br />
            responsibilities.
          </h2>

          <p className="max-w-[720px] text-[13.5px] leading-[1.6] font-normal text-[#5B5E73] sm:text-[14px]">
            An event plan can change in one organization before the responsible
            venue, club or event team receives the context they need. A useful
            coordination model makes ownership, dependencies and handoffs
            explicit.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3.5 lg:grid-cols-3">
          {CHALLENGE_CARDS.map((card) => (
            <div
              key={card.title}
              className="flex min-h-[146px] flex-col justify-start rounded-[14px] border border-[#E6E2D8] bg-white px-6 py-6 shadow-[0_1px_2px_rgba(30,26,59,0.02)] sm:px-7 sm:py-7"
            >
              <h3 className="mb-2.5 text-[15.5px] leading-[1.32] font-bold tracking-[-0.01em] text-[#231C46]">
                {card.title}
              </h3>

              <p className="text-[12.5px] leading-[1.58] font-normal text-[#66697D]">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
