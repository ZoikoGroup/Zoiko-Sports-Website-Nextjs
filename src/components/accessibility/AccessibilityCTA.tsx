import { Reveal } from "@/components/ui/Reveal";
import { faqHref, GhostButton, PrimaryButton, wrap } from "./shared";

export function AccessibilityCTA() {
  return (
    <section className="relative isolate overflow-hidden bg-[#1a1030] text-white">
      {/* Near-black purple on the left, brightening to blue on the right, as in the design */}
      <div className="absolute inset-0 -z-20 bg-[linear-gradient(100deg,#160c2a_0%,#24163f_35%,#1f2d66_70%,#2a72d0_100%)]" />
      <div className="absolute -right-32 -top-32 -z-10 h-[420px] w-[420px] rounded-full bg-[#4a5fd6]/35 blur-[110px]" />

      <div className={`${wrap} py-16 lg:py-[96px]`}>
        <Reveal className="max-w-[700px]">
          <h2 className="text-[clamp(1.9rem,3.6vw,2.6rem)] font-bold leading-[1.2] tracking-tight">
            Tell us what scope and evidence you expect to see here.
          </h2>
          <p className="mt-5 max-w-[640px] text-[16px] leading-[1.65] text-white/80">
            This statement grows as evidence is verified and approved — not before. Read what is already scoped, or
            return to the Trust Center for the wider assurance picture.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <PrimaryButton href={faqHref}>Read the FAQ</PrimaryButton>
            <GhostButton href="/trust">Back to Trust Overview</GhostButton>
          </div>
          <p className="mt-7 max-w-[580px] text-[12.5px] leading-[1.65] text-white/55">
            Never send passwords, medical details or participant records when describing a barrier. Venue, safety and
            competition decisions remain with authorized people.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
