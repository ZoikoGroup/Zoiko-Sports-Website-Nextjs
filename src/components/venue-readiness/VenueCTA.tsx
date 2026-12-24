"use client";

import React from "react";
import { ArrowRight } from "lucide-react";

interface CtaAction {
  readonly label: string;
  readonly href: string;
  readonly variant: "primary" | "secondary";
}

const CTA_ACTIONS: readonly CtaAction[] = [
  {
    label: "Explore the Platform",
    href: "#",
    variant: "primary",
  },
  {
    label: "Contact Our Team",
    href: "#",
    variant: "secondary",
  },
] as const;

export default function VenueCTA() {
  return (
    <section className="relative w-full overflow-hidden bg-[#161233] text-white antialiased selection:bg-[#FFD60A] selection:text-[#111827]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(58% 110% at 0% 10%, rgba(58, 36, 126, 0.78) 0%, rgba(22, 18, 51, 0) 72%), radial-gradient(75% 130% at 100% 90%, #1953AC 0%, #162B6A 48%, #161233 88%)",
        }}
      />

      <div className="relative mx-auto flex min-h-[268px] max-w-[1280px] flex-col justify-center px-6 py-12 sm:px-10 lg:px-16 lg:py-14">
        <div className="max-w-[780px]">
          <h2 className="mb-3.5 text-[30px] leading-[1.15] font-bold tracking-[-0.02em] text-white sm:text-[36px] lg:text-[40px]">
            Start with one fixture and its venue
            <br />
            dependencies.
          </h2>

          <p className="mb-7 max-w-[760px] text-[13.5px] leading-[1.6] font-normal text-[#C6CBE0] sm:text-[14px]">
            Describe the event type, venue readiness challenge and participating
            organizations. Any pilot scope, support and responsibilities must be
            reviewed and confirmed in writing. Share only what is needed to
            describe the workflow.
          </p>

          <div className="flex flex-wrap items-center gap-3.5">
            {CTA_ACTIONS.map((action) =>
              action.variant === "primary" ? (
                <a
                  key={action.label}
                  href={action.href}
                  className="group inline-flex h-[44px] items-center justify-center gap-2 rounded-[7px] bg-[#F5D328] px-6 text-[13px] font-semibold text-[#111827] shadow-[0_6px_20px_rgba(245,211,40,0.22)] transition-all duration-200 hover:bg-[#FFE033] focus:ring-2 focus:ring-[#F5D328]/60 focus:outline-none"
                >
                  <span>{action.label}</span>
                  <ArrowRight className="h-3.5 w-3.5 stroke-[2.2] text-[#111827] transition-transform duration-200 group-hover:translate-x-0.5" />
                </a>
              ) : (
                <a
                  key={action.label}
                  href={action.href}
                  className="group inline-flex h-[44px] items-center justify-center gap-2 rounded-[7px] border border-white/30 bg-[#1B1942]/50 px-6 text-[13px] font-medium text-white backdrop-blur-[2px] transition-all duration-200 hover:border-white/55 hover:bg-white/[0.08] focus:ring-2 focus:ring-white/35 focus:outline-none"
                >
                  <span>{action.label}</span>
                  <ArrowRight className="h-3.5 w-3.5 stroke-[2] text-white/90 transition-transform duration-200 group-hover:translate-x-0.5" />
                </a>
              ),
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
