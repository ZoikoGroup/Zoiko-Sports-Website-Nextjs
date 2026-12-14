import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { wrap } from "./shared";

const principles = [
  {
    title: "A reserved route isn’t a hiring program",
    text: "/careers existing in navigation never by itself confirms that Zoiko Sports is actively recruiting.",
  },
  {
    title: "Discovery is separate from applying",
    text: "Browsing a role is never the same as a secure, consented application to a real employer.",
  },
  {
    title: "One commercial form, never a CV intake",
    text: "Scope a Pilot stays a sales route; it never collects résumés or candidate data.",
  },
  {
    title: "Withdrawal is atomic",
    text: "A closed or retracted role loses its card, detail page, search entry and schema the same day.",
  },
];

export function HiringPrinciples() {
  return (
    <section className="bg-[#24163A] text-[#F6F5F0]">
      <div className={`${wrap} py-16 lg:py-[88px]`}>
        <Reveal className="max-w-[780px]">
          <h2 className="text-[clamp(1.8rem,3.2vw,2.25rem)] font-extrabold leading-[1.2] tracking-tight text-[#F6F5F0]">
            A reserved route records a destination — it never substitutes for a hiring program.
          </h2>
          <p className="mt-3.5 text-[16px] leading-[1.65] text-[#F6F5F0]/78">
            Careers can describe the company and how applying would work. It never grants employment, confirms a legal
            employer or replaces a monitored recruiting owner.
          </p>
        </Reveal>

        <RevealGroup className="mt-9 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {principles.map((p) => (
            <RevealItem key={p.title} className="border-t border-white/18 pt-[18px]">
              <h3 className="font-heading text-[15px] font-bold text-[#F6F5F0]">{p.title}</h3>
              <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#F6F5F0]/68">{p.text}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
