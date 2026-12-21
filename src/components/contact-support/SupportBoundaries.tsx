import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { Photo, wrap } from "./shared";

const boundaries = [
  {
    title: "Authentication ≠ entitlement",
    text: "A signed-in user is never automatically an eligible contracted support user.",
  },
  {
    title: "Receipt ≠ acknowledgment",
    text: "\"Message received\" never implies a human has reviewed or accepted it.",
  },
  {
    title: "Support ≠ emergency dispatch",
    text: "Authorized local duty holders retain every safety and venue decision.",
  },
];

export function SupportBoundaries() {
  return (
    <section className="bg-[#24163A] text-[#F6F5F0]">
      <div className={`${wrap} grid items-center gap-10 py-16 lg:grid-cols-[1fr_286px] lg:gap-8 lg:py-[88px]`}>
        <div>
          <Reveal className="max-w-[720px]">
            <h2 className="text-[clamp(1.8rem,3.2vw,2.25rem)] font-extrabold leading-[1.2] tracking-tight text-[#F6F5F0]">
              Support can answer a question — it never grants access or authority.
            </h2>
            <p className="mt-3.5 text-[16px] leading-[1.65] text-[#F6F5F0]/78">
              These boundaries hold regardless of release stage.
            </p>
          </Reveal>

          <RevealGroup className="mt-9 grid gap-8 sm:grid-cols-3">
            {boundaries.map((b) => (
              <RevealItem key={b.title} className="border-t border-white/18 pt-[18px]">
                <h3 className="font-heading text-[15px] font-bold text-[#F6F5F0]">{b.title}</h3>
                <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#F6F5F0]/68">{b.text}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>

        <Reveal delay={0.2} className="mx-auto w-full max-w-[286px] lg:max-w-none">
          <Photo
            src="/images/contact-support/boundaries-tennis-forehand-swing.webp"
            alt="A tennis player in a lilac shirt and white headband swinging through a forehand"
            sizes="286px"
            imgClassName="object-center"
            className="aspect-[286/257] w-full rounded-none"
          />
        </Reveal>
      </div>
    </section>
  );
}
