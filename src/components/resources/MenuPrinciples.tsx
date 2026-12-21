import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { Photo, wrap } from "./shared";

const principles = [
  {
    title: "Published only with evidence",
    text: "A resource appears publicly only once its claims are matched to current, owner-approved evidence.",
  },
  {
    title: "Delivered ≠ endorsed",
    text: "An external link is checked for safety and reachability; it is never read as an endorsement of the destination.",
  },
  {
    title: "Withdrawal is atomic",
    text: "An invalidated resource is removed from cards, search, feature slot and related links the same day — not left stale.",
  },
];

export function MenuPrinciples() {
  return (
    <section className="bg-[#24163A] text-[#F6F5F0]">
      <div className={`${wrap} grid items-center gap-10 py-16 lg:grid-cols-[1fr_286px] lg:gap-12 lg:py-[68px]`}>
        <div>
          <Reveal className="max-w-[760px]">
            <h2 className="text-[clamp(1.8rem,3.2vw,2.25rem)] font-extrabold leading-[1.2] tracking-tight text-[#F6F5F0]">
              A menu entry is never evidence that a resource exists.
            </h2>
            <p className="mt-3.5 text-[16px] leading-[1.65] text-[#F6F5F0]/78">
              A reserved label in navigation means an owner has not yet signed off — not a broken link. Resources can
              explain responsibilities; they never substitute for the authority of people who run the event.
            </p>
          </Reveal>

          <RevealGroup className="mt-9 grid gap-8 sm:grid-cols-3">
            {principles.map((p) => (
              <RevealItem key={p.title} className="border-t border-white/18 pt-[18px]">
                <h3 className="font-heading text-[15px] font-bold text-[#F6F5F0]">{p.title}</h3>
                <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#F6F5F0]/68">{p.text}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>

        <Reveal delay={0.2} className="mx-auto w-full max-w-[286px]">
          <Photo
            src="/images/resources/principles-volleyball-forearm-pass.webp"
            alt="A volleyball player in knee pads bending low to make a forearm pass on an indoor court"
            sizes="286px"
            className="aspect-[286/306] w-full rounded-none"
          />
        </Reveal>
      </div>
    </section>
  );
}
