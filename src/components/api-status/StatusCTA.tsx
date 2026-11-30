import { Reveal } from "@/components/ui/Reveal";
import { GhostButton, PrimaryButton, wrap } from "./shared";

export function StatusCTA() {
  return (
    <section className="relative isolate overflow-hidden bg-[#1a1030] text-white">
      {/* Near-black purple on the left, brightening to blue on the right, as in the design */}
      <div className="absolute inset-0 -z-20 bg-[linear-gradient(100deg,#160c2a_0%,#24163f_35%,#1f2d66_70%,#2a72d0_100%)]" />
      <div className="absolute -right-32 -top-32 -z-10 h-[420px] w-[420px] rounded-full bg-[#4a5fd6]/35 blur-[110px]" />

      <div className={`${wrap} py-16 lg:py-[104px]`}>
        <Reveal className="max-w-[640px]">
          <h2 className="text-[clamp(1.9rem,3.6vw,2.6rem)] font-bold leading-[1.2] tracking-tight">
            Describe the interface you&apos;re evaluating, not a status claim.
          </h2>
          <p className="mt-5 max-w-[630px] text-[16px] leading-[1.65] text-white/80">
            Tell us which released interfaces, organizations and continuity expectations matter for your evaluation.
            Discuss Integrations routes to one shared review — never an automatic status, uptime or support commitment.
          </p>
        </Reveal>

        <Reveal delay={0.15} className="mt-8 flex flex-wrap gap-4">
          <PrimaryButton href="/pilot?topic=integrations">Discuss Integrations</PrimaryButton>
          <GhostButton href="/contact">Contact Zoiko Sports</GhostButton>
        </Reveal>

        <Reveal delay={0.25}>
          <p className="mt-8 max-w-[580px] text-[12.5px] leading-[1.65] text-white/55">
            Never send API keys, credentials or incident-sensitive records through this or any public form.
            Competition, venue and safety decisions remain with the authorized human duty holders.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
