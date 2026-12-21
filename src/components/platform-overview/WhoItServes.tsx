import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { altBg, Lead, line, sectionPad, SectionTitle, wrap } from "./shared";

const audiences = [
  {
    title: "Leagues and competition organizers",
    text: "See how fixtures relate to venue readiness, responsibilities and recorded decisions across the clubs and venues you coordinate.",
    cta: "For organizers",
    href: "/who-we-serve/leagues-organizers",
  },
  {
    title: "Clubs and teams",
    text: "Understand club-side tasks, acknowledgments and event responsibilities, described without promising tools that are not yet available.",
    cta: "For clubs",
    href: "/who-we-serve/clubs-teams",
  },
  {
    title: "Venue operators",
    text: "Keep what stays under venue control clearly separate from the shared coordination you do with an organizer.",
    cta: "For venues",
    href: "/who-we-serve/venue-operators",
  },
];

export function WhoItServes() {
  return (
    <section className={`${altBg} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[740px]">
          <SectionTitle>Who it serves.</SectionTitle>
          <Lead className="mt-5">
            Three starting points, each described in plain language. Supported sports and regions are confirmed during
            scoping, not assumed.
          </Lead>
        </Reveal>

        <div className="mt-9 grid gap-4 md:grid-cols-3 md:gap-0">
          {audiences.map((a, i) => (
            <Reveal key={a.title} delay={i * 0.08} className="h-full">
              <Link
                href={a.href}
                className={`group flex h-full flex-col rounded-[16px] border ${line} bg-white p-7 transition-shadow duration-300 hover:shadow-[0_14px_30px_-20px_rgba(36,22,58,0.35)]`}
              >
                <h3 className="font-heading text-[19px] font-bold leading-[1.3] text-[#24163A]">{a.title}</h3>
                <p className="mt-3 text-[14.5px] leading-[1.7] text-[#4A4458]">{a.text}</p>
                <span className="mt-auto pt-5 font-heading text-[14px] font-bold text-[#4B3C78] transition-colors duration-300 group-hover:text-brand-blue">
                  {a.cta}{" "}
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
