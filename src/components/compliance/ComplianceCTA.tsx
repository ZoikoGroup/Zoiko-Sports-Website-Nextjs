import { Reveal } from "@/components/ui/Reveal";
import { askHref, GhostButton, PrimaryButton, wrap } from "./shared";

export function ComplianceCTA() {
  return (
    <section className="relative isolate overflow-hidden bg-[#1a1030] text-white">
      {/* Near-black purple on the left, brightening to blue on the right, as in the design */}
      <div className="absolute inset-0 -z-20 bg-[linear-gradient(100deg,#160c2a_0%,#24163f_35%,#1f2d66_70%,#2a72d0_100%)]" />
      <div className="absolute -right-32 -top-32 -z-10 h-[420px] w-[420px] rounded-full bg-[#4a5fd6]/35 blur-[110px]" />

      <div className={`${wrap} py-16 lg:py-[96px]`}>
        <Reveal className="max-w-[700px]">
          <h2 className="text-[clamp(1.9rem,3.6vw,2.6rem)] font-bold leading-[1.2] tracking-tight">
            Ask what evidence currently exists — not what badge we can show.
          </h2>
          <p className="mt-5 max-w-[640px] text-[16px] leading-[1.65] text-white/80">
            Describe what a compliance or procurement reviewer needs to see for your organization. We will say plainly
            what is published, what is formally scoped and what remains out of scope today.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <PrimaryButton href={askHref}>Discuss Assurance Requirements</PrimaryButton>
            <GhostButton href="/trust">Back to Trust Overview</GhostButton>
          </div>
          <p className="mt-7 max-w-[560px] text-[12.5px] leading-[1.65] text-white/55">
            Never send passwords, audit reports or confidential evidence through this or any public form. Venue, safety
            and competition decisions remain with authorized people.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
