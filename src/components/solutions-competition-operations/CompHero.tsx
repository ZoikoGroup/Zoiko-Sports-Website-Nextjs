"use client";

import React from "react";
import { ArrowRight } from "lucide-react";

const HERO_ACTIONS = [
  {
    label: "Discuss your competition workflow",
    href: "#",
    variant: "primary",
  },
  {
    label: "Explore Solutions Overview",
    href: "#",
    variant: "secondary",
  },
] as const;

export default function CompHero() {
  return (
    <section className="relative w-full overflow-hidden bg-[#161233] text-white antialiased selection:bg-[#FFD60A] selection:text-[#111827]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(62% 84% at 0% 0%, rgba(56, 35, 122, 0.76) 0%, rgba(22, 18, 51, 0) 70%), radial-gradient(76% 112% at 100% 85%, #1950A8 0%, #162A66 48%, #161233 88%)",
        }}
      />

      <div className="relative mx-auto flex min-h-[540px] max-w-[1280px] flex-col justify-center px-6 py-14 sm:px-10 lg:flex-row lg:items-center lg:justify-between lg:gap-12 lg:px-16 lg:py-16">
        <div className="flex w-full max-w-[540px] flex-col items-start">
          <div className="mb-4 flex items-center gap-2 text-[11px] font-semibold tracking-[0.16em] text-[#E6B800] uppercase">
            <span>SOLUTIONS</span>
            <span className="text-[#E6B800]/80">/</span>
            <span>COMPETITION OPERATIONS</span>
          </div>

          <h1 className="mb-5 text-[38px] leading-[1.1] font-bold tracking-[-0.02em] text-white sm:text-[44px] lg:text-[48px]">
            Align the plan behind
            <br />
            every fixture.
          </h1>

          <p className="mb-7 max-w-[520px] text-[14.5px] leading-[1.6] font-normal text-[#C6CBE0] sm:text-[15px]">
            Zoiko Sports is being designed to help competition organizers
            coordinate event schedules, venue dependencies, responsibilities and
            recorded decisions with the organizations delivering each fixture.
          </p>

          <div className="mb-6 flex flex-col items-start gap-3">
            {HERO_ACTIONS.map((action) =>
              action.variant === "primary" ? (
                <a
                  key={action.label}
                  href={action.href}
                  className="inline-flex h-[44px] items-center justify-center rounded-[7px] bg-[#F5D328] px-6 text-[13.5px] font-semibold text-[#111827] shadow-[0_6px_20px_rgba(245,211,40,0.22)] transition-all duration-200 hover:bg-[#FFE033] focus:ring-2 focus:ring-[#F5D328]/60 focus:outline-none"
                >
                  {action.label}
                </a>
              ) : (
                <a
                  key={action.label}
                  href={action.href}
                  className="group inline-flex h-[44px] items-center justify-center gap-2 rounded-[7px] border border-white/30 bg-[#1B1942]/50 px-6 text-[13.5px] font-medium text-white backdrop-blur-[2px] transition-all duration-200 hover:border-white/55 hover:bg-white/[0.08] focus:ring-2 focus:ring-white/35 focus:outline-none"
                >
                  <span>{action.label}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-white/90 transition-transform duration-200 group-hover:translate-x-0.5" />
                </a>
              ),
            )}
          </div>

          <p className="max-w-[520px] text-[11px] leading-[1.5] text-[#9BA3BE]">
            Conceptual illustration. No live interface and no claim of
            implemented scheduling or approvals.
          </p>
        </div>

        <div className="mt-10 flex w-full justify-center lg:mt-0 lg:w-[54%] lg:justify-end">
          <div className="relative w-full max-w-[610px] overflow-hidden rounded-[12px] shadow-[0_24px_50px_rgba(0,0,0,0.42)] ring-1 ring-white/10">
            <img
              src="/images/comp/1.png"
              alt="Volleyball player diving to save the ball during a fixture"
              className="aspect-[16/10.5] h-auto w-full object-cover object-center"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
