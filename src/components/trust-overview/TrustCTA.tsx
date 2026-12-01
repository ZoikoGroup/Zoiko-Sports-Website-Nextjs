import { Reveal } from "@/components/ui/Reveal";
import { discussHref, Photo, PrimaryButton, wrap } from "./shared";

export function TrustCTA() {
  return (
    <section className="relative isolate overflow-hidden bg-[#1a1030] text-white">
      {/* Near-black purple on the left, brightening to blue on the right, as in the design */}
      <div className="absolute inset-0 -z-20 bg-[linear-gradient(100deg,#160c2a_0%,#24163f_35%,#1f2d66_70%,#2a72d0_100%)]" />
      <div className="absolute -right-32 -top-32 -z-10 h-[420px] w-[420px] rounded-full bg-[#4a5fd6]/35 blur-[110px]" />

      <div className={`${wrap} grid items-center gap-10 py-16 lg:grid-cols-[1fr_324px] lg:gap-14 lg:py-[96px]`}>
        <Reveal className="max-w-[640px]">
          <h2 className="text-[clamp(1.9rem,3.6vw,2.6rem)] font-bold leading-[1.2] tracking-tight">
            Discuss your assurance requirements.
          </h2>
          <p className="mt-5 max-w-[600px] text-[16px] leading-[1.65] text-white/80">
            Describe what a security, privacy or accessibility reviewer needs to see for your organization. We will
            tell you plainly what is published, what is in review and what remains out of scope today.
          </p>
          <div className="mt-8">
            <PrimaryButton href={discussHref}>Discuss Requirements</PrimaryButton>
          </div>
        </Reveal>

        <Reveal delay={0.15} className="mx-auto w-full max-w-[324px]">
          <Photo
            src="/images/trust-overview/cta-gymnast-beam.webp"
            alt="A gymnast mid-dismount above the balance beam in a competition hall"
            sizes="324px"
            className="aspect-[324/219] w-full"
          />
        </Reveal>
      </div>
    </section>
  );
}
