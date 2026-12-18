import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { altBg, line, sectionPad, SectionTitle, wrap } from "./shared";

const sides = [
  {
    title: "Organizers",
    text: "Monitor prerequisites across venues and clubs without taking over anyone’s site checks.",
    cta: "For organizers",
    href: "/who-we-serve/leagues-organizers",
  },
  {
    title: "Venues",
    text: "Own site checks and the evidence behind them, with the organizer seeing what it is permitted to see.",
    cta: "For venues",
    href: "/who-we-serve/venue-operators",
  },
  {
    title: "Clubs",
    text: "See the tasks that are authorized for you, with permission boundaries kept explicit.",
    cta: "For clubs",
    href: "/who-we-serve/clubs-teams",
  },
];

export function ScopeAndValue() {
  return (
    <section className={`border-y ${line} ${altBg} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="rounded-[16px] bg-[#24163A] px-7 py-8 sm:px-8">
          <h2 className="font-heading text-[clamp(1.4rem,2.2vw,1.75rem)] font-bold leading-[1.25] text-[#FDCF24]">
            Scope and authority boundary
          </h2>
          <p className="mt-3 max-w-[860px] text-[15px] leading-[1.7] text-[#F6F5F0]/85">
            Venue management remains responsible for venue conditions and local standards. Event authorities remain
            responsible for operational approvals and safety decisions. This page is not a venue safety inspection or
            regulatory clearance.
          </p>
        </Reveal>

        <Reveal className="mt-12">
          <SectionTitle>Value for each side of the event.</SectionTitle>
        </Reveal>

        <div className="mt-9 grid gap-3 md:grid-cols-3">
          {sides.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08} className="h-full">
              <Link
                href={s.href}
                className={`group flex h-full flex-col rounded-[16px] border ${line} bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_36px_-22px_rgba(36,22,58,0.4)]`}
              >
                <h3 className="font-heading text-[19px] font-bold text-[#24163A]">{s.title}</h3>
                <p className="mt-3 text-[14.5px] leading-[1.65] text-[#4A4458]">{s.text}</p>
                <span className="mt-auto pt-5 font-heading text-[14px] font-bold text-[#4B3C78] transition-colors duration-300 group-hover:text-brand-blue">
                  {s.cta}{" "}
                  <span aria-hidden className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
