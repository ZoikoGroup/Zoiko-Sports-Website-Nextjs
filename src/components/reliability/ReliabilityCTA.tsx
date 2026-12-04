import { Reveal } from "@/components/ui/Reveal";
import { askHref, GhostButton, PrimaryButton, wrap } from "./shared";

export function ReliabilityCTA() {
  return (
    <section className="relative isolate overflow-hidden bg-[#24163A] text-[#F6F5F0]">
      <div className="absolute inset-0 -z-20 bg-[linear-gradient(147deg,#120B21_0%,#24163A_27%,#1E3468_76%,#2076C9_100%)]" />
      <div className="absolute -right-24 -top-32 -z-10 h-[340px] w-[340px] rounded-full bg-[#7B5CFF]/26 blur-[65px]" />
      <div className="absolute -bottom-36 -left-24 -z-10 h-[360px] w-[360px] rounded-full bg-[#3C8CFF]/28 blur-[70px]" />

      <div className={`${wrap} py-16 lg:py-24`}>
        <Reveal className="max-w-[740px]">
          <h2 className="text-[clamp(1.9rem,3.6vw,2.5rem)] font-extrabold leading-[1.2] tracking-tight text-[#F6F5F0]">
            Discuss operating requirements.
          </h2>
          <p className="mt-5 max-w-[660px] text-[16px] leading-[1.6] text-[#F6F5F0]/78">
            Describe the operating arrangements, evidence and dependency detail your organization needs to see. We will
            tell you plainly what is published, what is in review and what remains open today.
          </p>
          <div className="mt-7 flex flex-wrap gap-3.5">
            <PrimaryButton href={askHref}>Discuss Requirements</PrimaryButton>
            <GhostButton href="/trust">Back to Trust Overview</GhostButton>
          </div>
          <p className="mt-7 max-w-[620px] text-[13px] font-semibold leading-[1.6] text-[#F6F5F0]/55">
            Never send credentials, incident narratives or medical/venue details through a general inquiry. Venue,
            safety and competition decisions remain with authorized people.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
