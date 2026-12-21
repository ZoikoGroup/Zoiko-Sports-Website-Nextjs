import Image from "next/image";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { wrap } from "./shared";

const steps = [
  {
    step: "Step 01",
    title: "Plan",
    text: "Connect the competition schedule, venue, participating organizations, owners and deadlines.",
    src: "/images/company/steps-volleyball-dig-red-kit.webp",
    alt: "A volleyball player in a red kit crouching to dig the ball on an indoor court",
  },
  {
    step: "Step 02",
    title: "Prepare",
    text: "Track readiness, dependencies and approvals before the event.",
    src: "/images/company/steps-footballer-overhead-kick.webp",
    alt: "A footballer in a white kit striking an overhead kick in a stadium",
  },
  {
    step: "Step 03",
    title: "Coordinate",
    text: "Record operational exceptions, assign owners and communicate material changes to authorized teams.",
    src: "/images/company/steps-taekwondo-high-kick-bout.webp",
    alt: "Two taekwondo athletes in protective gear exchanging high kicks during a bout",
  },
  {
    step: "Step 04",
    title: "Review",
    text: "Reconstruct decisions, close follow-up work and retain the agreed event record.",
    src: "/images/company/steps-judo-throw-blue-gi.webp",
    alt: "A judoka in a blue gi being thrown over by an opponent in white during a contest",
  },
];

export function WhereItStarts() {
  return (
    <section className="relative isolate overflow-hidden bg-[#24163A] py-14 text-[#F6F5F0] lg:py-24">
      <div className={wrap}>
        <Reveal className="max-w-[700px]">
          <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-[#FDCF24]">How it works</p>
          <h2 className="mt-4 text-[clamp(1.8rem,3.2vw,2.25rem)] font-extrabold leading-[1.2] tracking-tight text-[#F6F5F0]">
            Where Zoiko Sports starts
          </h2>
          <p className="mt-4 text-[15.5px] leading-[1.65] text-[#F6F5F0]/72">
            The initial product focus is competition and venue coordination, organized around four stages that buyers
            and operational teams can follow without learning a new vocabulary.
          </p>
        </Reveal>

        <RevealGroup className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <RevealItem key={s.title} className="group">
              <div className="relative aspect-[310/235] overflow-hidden border-b-[3px] border-[#FDCF24]">
                <Image
                  src={s.src}
                  alt={s.alt}
                  fill
                  sizes="(min-width: 1024px) 310px, (min-width: 640px) 50vw, 95vw"
                  className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                />
              </div>
              <div className="px-6 pb-6 pt-6">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#F6F5F0]/50">{s.step}</p>
                <h3 className="mt-2 font-heading text-[17px] font-bold text-[#F6F5F0]">{s.title}</h3>
                <p className="mt-3 max-w-[260px] text-[13.5px] leading-[1.6] text-[#F6F5F0]/62">{s.text}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal delay={0.1} className="mt-8 rounded-xl border border-white/12 bg-white/[0.05] px-6 py-5">
          <p className="text-[13px] leading-[1.7] text-[#F6F5F0]/62">
            Zoiko Sports supports the flow of information, responsibility and approvals. Authorized people and
            organizations retain authority for operational, safety, competition and other real-world decisions — a
            software record is not independent authorization to operate an event or venue.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
