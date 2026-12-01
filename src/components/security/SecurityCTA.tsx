import { Reveal } from "@/components/ui/Reveal";
import { askHref, GhostButton, Photo, PrimaryButton, wrap } from "./shared";

export function SecurityCTA() {
  return (
    <section className="relative isolate overflow-hidden bg-[#1a1030] text-white">
      {/* Near-black purple on the left, brightening to blue on the right, as in the design */}
      <div className="absolute inset-0 -z-20 bg-[linear-gradient(100deg,#160c2a_0%,#24163f_35%,#1f2d66_70%,#2a72d0_100%)]" />
      <div className="absolute -right-32 -top-32 -z-10 h-[420px] w-[420px] rounded-full bg-[#4a5fd6]/35 blur-[110px]" />

      <div className={`${wrap} grid items-center gap-10 py-16 lg:grid-cols-[1fr_324px] lg:gap-14 lg:py-[96px]`}>
        <Reveal className="max-w-[680px]">
          <h2 className="text-[clamp(1.9rem,3.6vw,2.6rem)] font-bold leading-[1.2] tracking-tight">
            Describe your diligence requirement, not a claim to verify.
          </h2>
          <p className="mt-5 max-w-[630px] text-[16px] leading-[1.65] text-white/80">
            Tell us what a security or procurement reviewer needs to see for your organization. We will say plainly
            what is published, what is under review and what stays out of scope today.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <PrimaryButton href={askHref}>Ask a Security Question</PrimaryButton>
            <GhostButton href="/contact">Contact Zoiko Sports</GhostButton>
          </div>
          <p className="mt-7 max-w-[580px] text-[12.5px] leading-[1.65] text-white/55">
            Never send passwords, API keys, audit reports or incident files through this or any public form. Venue,
            safety and competition decisions remain with authorized people.
          </p>
        </Reveal>

        <Reveal delay={0.15} className="mx-auto w-full max-w-[324px]">
          <Photo
            src="/images/security/cta-volleyball-dig.webp"
            alt="A volleyball player crouched low with arms together to dig the ball"
            sizes="324px"
            className="aspect-[324/275] w-full"
          />
        </Reveal>
      </div>
    </section>
  );
}
