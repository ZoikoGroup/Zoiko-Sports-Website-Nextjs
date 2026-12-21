import { Reveal } from "@/components/ui/Reveal";
import { contactHref, GhostButton, operatingModelId, PrimaryButton, wrap } from "./shared";

const arrow = (
  <span aria-hidden className="ml-2.5 inline-block transition-transform duration-300 group-hover:translate-x-1">
    →
  </span>
);

export function PlatformCTA() {
  return (
    <section className="relative isolate overflow-hidden bg-[#24163A] text-[#F6F5F0]">
      <div className="absolute inset-0 -z-20 bg-[linear-gradient(147deg,#120B21_0%,#24163A_27%,#1E3468_76%,#2076C9_100%)]" />
      <div className="absolute -left-24 -top-32 -z-10 h-[340px] w-[340px] rounded-full bg-[#7B5CFF]/26 blur-[65px]" />
      <div className="absolute -bottom-36 -right-24 -z-10 h-[360px] w-[360px] rounded-full bg-[#3C8CFF]/28 blur-[70px]" />

      <div className={`${wrap} py-16 lg:py-24`}>
        <Reveal className="max-w-[840px]">
          <h2 className="text-[clamp(1.9rem,3.6vw,2.5rem)] font-extrabold leading-[1.2] tracking-tight text-[#F6F5F0]">
            Scope an event or fixture-block pilot.
          </h2>
          <p className="mt-5 max-w-[790px] text-[16px] leading-[1.65] text-[#F6F5F0]/78">
            Tell us about one event or a block of fixtures. We will discuss what is in scope and what is not, with no
            commitments assumed in advance.
          </p>
          <div className="mt-7 flex flex-wrap gap-3.5">
            <PrimaryButton href={`#${operatingModelId}`}>
              Explore the Platform{arrow}
            </PrimaryButton>
            <GhostButton href={contactHref}>Contact Our Team{arrow}</GhostButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
