import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { altBg, line, sectionPad, storyHref, wrap } from "./shared";

const columns = [
  {
    title: "Why Zoiko Sports exists",
    text: "Sport is connected in the real world. Its systems often are not. We focus on the handoffs and decisions that connect plans, readiness, event-day work and review.",
  },
  {
    title: "Our initial focus",
    text: "Start with one event or fixture block and a defined set of participating organizations, responsibilities and review measures. Availability and supported functions depend on the agreed pilot scope.",
  },
];

export function WhyAndFocus() {
  return (
    <section className={`${altBg} ${sectionPad}`}>
      <div className={wrap}>
        <div className="grid gap-10 md:grid-cols-2 md:gap-14">
          {columns.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.1}>
              <h2 className="text-[clamp(1.5rem,2.4vw,1.75rem)] font-extrabold leading-[1.25] tracking-tight text-[#24163A]">
                {c.title}
              </h2>
              <p className="mt-4 max-w-[560px] text-[15px] leading-[1.7] text-[#4A4458]">{c.text}</p>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15} className="mt-10">
          <Link
            href={storyHref}
            className={`group flex flex-wrap items-center justify-between gap-3 rounded-xl border ${line} bg-white px-6 py-5 transition-shadow duration-300 hover:shadow-[0_14px_30px_-20px_rgba(36,22,58,0.35)]`}
          >
            <span className="text-[14px] leading-[1.5] text-[#4A4458]">
              Our origin, vision, mission and the problems we are designed to address live on the About Us page.
            </span>
            <span className="font-heading text-[14px] font-bold text-[#24163A]">
              Read Our Story{" "}
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
            </span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
