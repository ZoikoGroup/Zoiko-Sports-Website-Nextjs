"use client";

import React from "react";

export default function OverviewHero() {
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
          <div className="mb-4 text-[11px] font-semibold tracking-[0.16em] text-[#E6B800] uppercase">
            SOLUTIONS FOR SPORTS OPERATIONS
          </div>

          <h1 className="mb-5 text-[38px] leading-[1.1] font-bold tracking-[-0.02em] text-white sm:text-[44px] lg:text-[48px]">
            Coordinate the
            <br />
            organizations behind the
            <br />
            event.
          </h1>

          <p className="mb-5 max-w-[520px] text-[14.5px] leading-[1.6] font-normal text-[#C6CBE0] sm:text-[15px]">
            Zoiko Sports is being designed to help competition organizers, clubs
            and venues work from clearer responsibilities, event context and
            recorded decisions when preparing and delivering a sporting event.
          </p>

          <p className="mb-7 max-w-[520px] text-[13px] leading-[1.55] font-normal text-[#B0B7CF]">
            Start with the handoffs among competition organizers, clubs and
            venues.
          </p>

          <div className="mb-7 flex flex-wrap items-center gap-3.5">
            <a
              href="#"
              className="inline-flex h-[46px] items-center justify-center rounded-[7px] bg-[#F5D328] px-6 text-[13.5px] font-semibold text-[#111827] shadow-[0_6px_20px_rgba(245,211,40,0.22)] transition-all duration-200 hover:bg-[#FFE033] focus:ring-2 focus:ring-[#F5D328]/60 focus:outline-none"
            >
              Discuss your coordination needs
            </a>
          </div>

          <p className="max-w-[520px] text-[11px] leading-[1.5] text-[#9BA3BE]">
            Intended model. No claim of a live workflow, automatic
            synchronization or universal access.
          </p>
        </div>

        <div className="mt-10 flex w-full justify-center lg:mt-0 lg:w-[54%] lg:justify-end">
          <div className="relative w-full max-w-[610px] overflow-hidden rounded-[12px] shadow-[0_24px_50px_rgba(0,0,0,0.42)] ring-1 ring-white/10">
            <img
              src="/images/overview/1.png"
              alt="Volleyball player digging a ball on an indoor court"
              className="aspect-[16/10.6] h-auto w-full object-cover object-center"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
