import { Reveal } from "@/components/ui/Reveal";
import { GhostButton, PrimaryButton, wrap } from "./shared";

/** Exact 16x16 arrow icon exported from Figma nodes 749:27069 and 749:27073, styled with currentColor. */
function FigmaArrowRight() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M3.5 8H12.5M8 3.5L12.5 8L8 12.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function DecisionsCTA() {
  return (
    <section className="relative isolate overflow-hidden bg-[#24163A] text-[#F6F5F0]">
      <div className="absolute inset-0 -z-20 bg-[linear-gradient(152deg,#120B21_0%,#24163A_23%,#1E3468_80%,#2076C9_100%)]" />
      <div className="absolute -left-20 -top-28 -z-10 h-[320px] w-[320px] rounded-full bg-[#7B5CFF]/28 blur-[60px]" />
      <div className="absolute -bottom-36 -right-20 -z-10 h-[380px] w-[380px] rounded-full bg-[#3C8CFF]/30 blur-[70px]" />

      <div className={`${wrap} py-16 lg:py-24`}>
        <Reveal className="max-w-[920px]">
          <h2 className="text-[clamp(2rem,4vw,3.125rem)] font-extrabold leading-[1.1] tracking-[-0.01em] text-[#F6F5F0]">
            Scope an event or fixture-block pilot.
          </h2>
          <p className="mt-4 max-w-[780px] text-[18px] leading-[1.6] text-[#F6F5F0]/82">
            Tell us about one event or a block of fixtures. We will discuss what is in scope and what is not, with no
            commitments assumed in advance.
          </p>
          <div className="mt-7 flex flex-wrap gap-3.5">
            <PrimaryButton href="/platform">
              <span>Explore the Platform</span>
              <FigmaArrowRight />
            </PrimaryButton>
            <GhostButton href="/contact">
              <span>Contact Our Team</span>
              <FigmaArrowRight />
            </GhostButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
