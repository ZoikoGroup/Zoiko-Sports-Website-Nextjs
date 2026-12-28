"use client";

import React from "react";

interface PathwayCard {
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
  readonly buyerProblem: string;
  readonly footnote: string;
}

const PATHWAY_CARDS: readonly PathwayCard[] = [
  {
    eyebrow: "PATHWAY 01",
    title: "Competition Operations",
    description:
      "Connect competition planning decisions with the venue and people who need to act on them.",
    buyerProblem:
      "Schedule-to-venue responsibilities and approval handoffs fragment.",
    footnote: "Not a generic tournament-software claim.",
  },
  {
    eyebrow: "PATHWAY 02",
    title: "Venue Readiness",
    description:
      "Clarify which venue preparation checks are due, who owns them and what evidence remains outstanding.",
    buyerProblem:
      "Venues and organizers struggle to agree which checks are complete and who owns them.",
    footnote: "Not a safety sign-off or certified readiness.",
  },
  {
    eyebrow: "PATHWAY 03",
    title: "Cross-Organization Coordination",
    description:
      "Define role-bounded handoffs between participating organizers, clubs and venue teams.",
    buyerProblem:
      "Updates cross organizational boundaries without a reliable responsibility and visibility model.",
    footnote: "Scoped, not universally shared.",
  },
  {
    eyebrow: "PATHWAY 04",
    title: "Event-Day Exceptions",
    description:
      "Give operational issues an accountable owner, decision context and a follow-up path.",
    buyerProblem:
      "Operational failures need ownership, resolution and authorized decision records.",
    footnote: "No real-time or automated resolution claim.",
  },
] as const;

export default function OverviewPathways() {
  return (
    <section className="w-full bg-white py-14 text-[#1E1A3B] antialiased sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-16">
        <h2 className="mb-8 text-[30px] leading-[1.15] font-bold tracking-[-0.02em] text-[#231C46] sm:text-[36px] lg:text-[40px]">
          Four pathways into the same event.
        </h2>

        <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
          {/* Left Column: 2x2 Pathway Cards Grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8">
            {PATHWAY_CARDS.map((card) => (
              <div
                key={card.eyebrow}
                className="flex flex-col justify-between rounded-[14px] border border-[#E6E2D8] bg-[#F7F5F0] px-6 py-6 shadow-[0_1px_2px_rgba(30,26,59,0.02)]"
              >
                <div>
                  <div className="mb-2.5 text-[10px] font-semibold tracking-[0.12em] text-[#7D7F8E] uppercase">
                    {card.eyebrow}
                  </div>

                  <h3 className="mb-2.5 text-[17.5px] leading-[1.25] font-bold tracking-[-0.01em] text-[#231C46]">
                    {card.title}
                  </h3>

                  <p className="mb-3.5 text-[12.5px] leading-[1.55] font-normal text-[#4D5064]">
                    {card.description}
                  </p>

                  <p className="mb-4 text-[12px] leading-[1.55] font-normal text-[#5B5E73]">
                    <strong className="font-semibold text-[#231C46]">
                      The buyer problem:
                    </strong>{" "}
                    {card.buyerProblem}
                  </p>
                </div>

                <p className="text-[11.5px] leading-[1.45] font-normal text-[#7D7F8E]">
                  {card.footnote}
                </p>
              </div>
            ))}
          </div>

          {/* Right Column: Vertical Volleyball Image */}
          <div className="lg:col-span-4">
            <div className="relative h-full min-h-[340px] w-full overflow-hidden rounded-[14px] bg-[#E8E6E0] shadow-[0_10px_28px_rgba(24,20,48,0.08)]">
              <img
                src="/images/overview/2.png"
                alt="Volleyball player reaching to pass the ball during an indoor match"
                className="h-full w-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
