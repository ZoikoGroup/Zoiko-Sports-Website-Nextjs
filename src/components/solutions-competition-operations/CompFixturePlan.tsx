"use client";

import React from "react";

interface FixtureChallenge {
  title: string;
  description: string;
}

const FIXTURE_CHALLENGES: readonly FixtureChallenge[] = [
  {
    title: "Revised fixture time",
    description:
      "A new start time reaches some teams before others, and nobody is sure which version is current.",
  },
  {
    title: "Venue and club dependencies",
    description:
      "Access, stewarding, officials and travel all depend on the time, and each is owned by a different organization.",
  },
] as const;

export default function CompFixturePlan() {
  return (
    <section className="w-full bg-[#F6F4EF] py-14 text-[#1E1A3B] antialiased sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-7">
          {/* Left Column: Heading, Intro & 2 Cards */}
          <div className="flex flex-col lg:col-span-8">
            <h2 className="mb-4 max-w-[680px] text-[30px] leading-[1.13] font-bold tracking-[-0.02em] text-[#231C46] sm:text-[36px] lg:text-[40px]">
              A fixture plan is only useful when the right
              <br />
              organizations can act on it.
            </h2>

            <p className="mb-7 max-w-[740px] text-[13.5px] leading-[1.6] font-normal text-[#5B5E73] sm:text-[14px]">
              A start-time change can affect venue access, stewarding, officials
              and club travel. The operational challenge is not only updating a
              time; it is clarifying which change has been approved, who is
              accountable and which participants have the information they need.
            </p>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {FIXTURE_CHALLENGES.map((item) => (
                <div
                  key={item.title}
                  className="flex min-h-[158px] flex-col justify-start rounded-[12px] border border-[#E6E2D8] bg-white px-6 py-6 shadow-[0_1px_2px_rgba(30,26,59,0.02)]"
                >
                  <h3 className="mb-2.5 text-[15px] leading-[1.35] font-bold text-[#231C46]">
                    {item.title}
                  </h3>
                  <p className="text-[12.5px] leading-[1.58] font-normal text-[#66697D]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Vertical/Portrait Action Image */}
          <div className="lg:col-span-4">
            <div className="relative overflow-hidden rounded-[12px] bg-[#E8E6E0] shadow-[0_10px_28px_rgba(24,20,48,0.08)]">
              <img
                src="/images/comp/2.png"
                alt="Field hockey player lunging to strike the ball on grass pitch"
                className="aspect-[1.04/1] h-auto w-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
