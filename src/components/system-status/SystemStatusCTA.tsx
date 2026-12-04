import { Reveal } from "@/components/ui/Reveal";
import { askHref, GhostButton, PrimaryButton, wrap } from "./shared";

export function SystemStatusCTA() {
  return (
    <section className="relative isolate overflow-hidden bg-[#24163A] text-[#F6F5F0]">
      <div className="absolute inset-0 -z-20 bg-[linear-gradient(144deg,#120B21_0%,#24163A_29%,#1E3468_74%,#2076C9_100%)]" />
      <div className="absolute -right-24 -top-32 -z-10 h-[340px] w-[340px] rounded-full bg-[#7B5CFF]/26 blur-[65px]" />
      <div className="absolute -bottom-36 -left-24 -z-10 h-[360px] w-[360px] rounded-full bg-[#3C8CFF]/28 blur-[70px]" />

      <div className={`${wrap} py-16 lg:py-24`}>
        <Reveal className="max-w-[740px]">
          <h2 className="text-[clamp(1.9rem,3.6vw,2.5rem)] font-extrabold leading-[1.2] tracking-tight text-[#F6F5F0]">
            Describe the monitoring you&apos;d need, not a status claim.
          </h2>
          <p className="mt-5 max-w-[660px] text-[16px] leading-[1.6] text-[#F6F5F0]/78">
            Tell us which services, organizations and freshness expectations matter for your evaluation. Discussing
            requirements routes to one shared review — never an automatic status, uptime or support commitment.
          </p>
          <div className="mt-7 flex flex-wrap gap-3.5">
            <PrimaryButton href={askHref}>Discuss Requirements</PrimaryButton>
            <GhostButton href="/trust">Back to Trust Overview</GhostButton>
          </div>
          <p className="mt-7 max-w-[620px] text-[13px] font-semibold leading-[1.6] text-[#F6F5F0]/55">
            Never send credentials, incident narratives or monitoring secrets through this or any public form. Venue,
            safety and competition decisions remain with authorized people.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
