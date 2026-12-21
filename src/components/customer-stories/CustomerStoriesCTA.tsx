import { Reveal } from "@/components/ui/Reveal";
import { correctionHref, GhostButton, pilotHref, PrimaryButton, wrap } from "./shared";

export function CustomerStoriesCTA() {
  return (
    <section className="relative isolate overflow-hidden bg-[#24163A] text-[#F6F5F0]">
      <div className="absolute inset-0 -z-20 bg-[linear-gradient(147deg,#120B21_0%,#24163A_27%,#1E3468_76%,#2076C9_100%)]" />
      <div className="absolute -right-24 -top-32 -z-10 h-[340px] w-[340px] rounded-full bg-[#7B5CFF]/26 blur-[65px]" />
      <div className="absolute -bottom-36 -left-24 -z-10 h-[360px] w-[360px] rounded-full bg-[#3C8CFF]/28 blur-[70px]" />

      <div className={`${wrap} py-16 lg:py-24`}>
        <Reveal className="max-w-[740px]">
          <h2 className="text-[clamp(1.9rem,3.6vw,2.5rem)] font-extrabold leading-[1.3] tracking-tight text-[#F6F5F0]">
            See a problem that looks like yours?
            <br />
            Talk to us directly.
          </h2>
          <p className="mt-5 max-w-[640px] text-[16px] leading-[1.6] text-[#F6F5F0]/78">
            Describe your coordination problem and we will tell you plainly whether a comparable verified case exists.
            Spotted an inaccurate claim in a published story? Use the correction route instead — never attach
            confidential evidence to a general inquiry.
          </p>
          <div className="mt-7 flex flex-wrap gap-3.5">
            <PrimaryButton href={pilotHref}>Scope a Pilot</PrimaryButton>
            <GhostButton href={correctionHref}>Report a Correction</GhostButton>
          </div>
          <p className="mt-7 max-w-[560px] text-[13px] font-semibold leading-[1.6] text-[#F6F5F0]/55">
            A disputed claim is suppressed on receipt pending re-evidencing — corrections are never left live until a
            scheduled review.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
