"use client";

import React from "react";
import { Circle } from "lucide-react";

interface CheckCard {
  readonly category: string;
  readonly title: string;
  readonly status: string;
  readonly owner: string;
  readonly due: string;
  readonly reviewer: string;
  readonly note: string;
}

interface CheckGroup {
  readonly title: string;
  readonly description: string;
}

const CHECK_CARDS: readonly CheckCard[] = [
  {
    category: "ACCESS",
    title: "East entrance ramp inspection",
    status: "Open",
    owner: "Venue Operations",
    due: "09:00 PDT",
    reviewer: "Assigned reviewer",
    note: "Staff and reviewer must still handle this under real procedures.",
  },
  {
    category: "STEWARDING",
    title: "Final steward count approval",
    status: "Open",
    owner: "Event manager",
    due: "10:00 PDT",
    reviewer: "Assigned reviewer",
    note: "A pending staffing item is never silently closed.",
  },
] as const;

const CHECK_GROUPS: readonly CheckGroup[] = [
  {
    title: "Access",
    description: "Entrances, ramps, turnstiles and flow.",
  },
  {
    title: "Stewarding",
    description: "Staff counts, briefings and positions.",
  },
  {
    title: "Communications",
    description: "PA, radios and contact points.",
  },
  {
    title: "Equipment",
    description: "Operational equipment and its owners.",
  },
] as const;

export default function VenueCheckStates() {
  return (
    <section className="w-full bg-[#F6F4EF] py-14 text-[#1E1A3B] antialiased sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-16">
        {/* Top Badge & Heading */}
        <div className="mb-8 max-w-[740px]">
          <div className="mb-4 inline-flex items-center rounded-full bg-[#F5D328] px-3 py-1 text-[9.5px] font-bold tracking-[0.06em] text-[#111827] uppercase">
            FICTIONAL EXAMPLE — NOT LIVE VENUE DATA
          </div>

          <h2 className="mb-2.5 text-[30px] leading-[1.14] font-bold tracking-[-0.02em] text-[#231C46] sm:text-[36px] lg:text-[40px]">
            Three checks, three different states.
          </h2>

          <p className="text-[13px] leading-[1.58] font-normal text-[#5B5E73] sm:text-[13.5px]">
            Each check shows its source, owner, due point and reviewer. There is
            no &ldquo;venue safe&rdquo; banner.
          </p>
        </div>

        {/* 3-Column Row: 2 Check Cards + 1 Volleyball Image */}
        <div className="grid grid-cols-1 items-stretch gap-4 lg:grid-cols-3">
          {CHECK_CARDS.map((card) => (
            <div
              key={card.title}
              className="flex flex-col justify-between rounded-[14px] border border-[#E6E2D8] bg-white p-6 shadow-[0_1px_2px_rgba(30,26,59,0.02)]"
            >
              <div>
                <div className="mb-2 text-[9.5px] font-semibold tracking-[0.12em] text-[#7D7F8E] uppercase">
                  {card.category}
                </div>

                <h3 className="mb-3 text-[16px] leading-[1.3] font-bold tracking-[-0.01em] text-[#231C46]">
                  {card.title}
                </h3>

                <div className="mb-2.5 flex items-center gap-1.5 text-[12px] font-semibold text-[#231C46]">
                  <Circle className="h-3 w-3 stroke-[2.2] text-[#231C46]" />
                  <span>{card.status}</span>
                </div>

                <div className="space-y-1.5 text-[12px] leading-[1.45] text-[#4D5064]">
                  <p>
                    <strong className="font-semibold text-[#231C46]">
                      Owner:
                    </strong>{" "}
                    {card.owner}
                  </p>
                  <p>
                    <strong className="font-semibold text-[#231C46]">
                      Due:
                    </strong>{" "}
                    {card.due}
                  </p>
                  <p>
                    <strong className="font-semibold text-[#231C46]">
                      Reviewer:
                    </strong>{" "}
                    {card.reviewer}
                  </p>
                </div>
              </div>

              <p className="mt-5 text-[11.5px] leading-[1.5] text-[#66697D] italic">
                {card.note}
              </p>
            </div>
          ))}

          {/* Right Image Card */}
          <div className="relative min-h-[240px] w-full overflow-hidden rounded-[14px] bg-[#E8E6E0] shadow-[0_10px_28px_rgba(24,20,48,0.06)]">
            <img
              src="/images/venue/3.png"
              alt="Volleyball player preparing to pass the ball on an indoor court"
              className="h-full w-full object-cover object-top"
            />
          </div>
        </div>

        {/* Bottom Block: Venue-Side Check Groups */}
        <div className="mt-9">
          <div className="mb-3 text-[10px] font-semibold tracking-[0.12em] text-[#5B5E73] uppercase">
            VENUE-SIDE CHECK GROUPS
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {CHECK_GROUPS.map((group) => (
              <div
                key={group.title}
                className="flex min-h-[82px] flex-col justify-start rounded-[12px] border border-[#E6E2D8] bg-white px-5 py-4 shadow-[0_1px_2px_rgba(30,26,59,0.02)]"
              >
                <h3 className="mb-1 text-[13.5px] leading-[1.3] font-bold text-[#231C46]">
                  {group.title}
                </h3>
                <p className="text-[11.5px] leading-[1.45] font-normal text-[#66697D]">
                  {group.description}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-3 text-[11px] leading-[1.45] text-[#7D7F8E]">
            The groups are examples. They are not a complete or statutory
            checklist.
          </p>
        </div>
      </div>
    </section>
  );
}
