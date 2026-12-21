import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { cream, Lead, line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

const links = [
  { label: "Request an integration", href: "/integrations/request" },
  { label: "Existing systems assessment", href: "/integrations" },
];

const scoping = [
  { title: "Markets", text: "Which regions can be served, confirmed per engagement." },
  { title: "Sports", text: "Which sports are in scope for a pilot, agreed during scoping." },
  { title: "Connectivity", text: "Network conditions at venues and how they affect coordination." },
  { title: "Support", text: "What service and support expectations apply to the pilot." },
  { title: "Readiness", text: "What is available now and what remains in design." },
];

export function IntegrateBeforeReplace() {
  return (
    <section className={sectionPad}>
      <div className={`${wrap} grid gap-10 lg:grid-cols-2 lg:gap-8`}>
        <div className="flex flex-col">
          <Reveal>
            <SectionTitle>Integrate before replace.</SectionTitle>
            <Lead className="mt-4">Integration needs are reviewed during scoping.</Lead>
            <p className="mt-4 text-[14.5px] leading-[1.6] text-[#4A4458]">
              No connector, partner logo or version is listed here until it has been independently verified.
            </p>
            <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2">
              {links.map((l) => (
                <Link
                  key={l.label}
                  href={l.href}
                  className="font-heading text-[14px] font-bold text-[#4B3C78] underline underline-offset-4 transition-colors duration-300 hover:text-brand-blue"
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1} className="mt-9 lg:mt-auto lg:pt-9">
            <Photo
              src="/images/platform-overview/integrate-fencers-mid-air-lunge.webp"
              alt="Two fencers in white mid-bout under arena lights, one airborne in a lunge as the other raises an arm"
              sizes="(min-width: 1024px) 588px, 90vw"
              className="aspect-[588/222] w-full"
            />
          </Reveal>
        </div>

        <Reveal delay={0.15} className={`overflow-hidden rounded-[16px] border ${line} ${cream}`}>
          <p className="bg-[#24163A] px-6 py-4 text-[13px] font-bold uppercase tracking-[0.08em] text-[#FDCF24]">
            Confirmed during scoping
          </p>
          <ul>
            {scoping.map((s, i) => (
              <li
                key={s.title}
                className={`px-6 py-4 transition-colors duration-300 hover:bg-white/70 ${i > 0 ? "border-t border-[#E7E3DA]" : ""}`}
              >
                <p className="font-heading text-[15px] font-bold text-[#24163A]">{s.title}</p>
                <p className="mt-1 text-[13.5px] text-[#4A4458]">{s.text}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
