import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { cream, faqHref, line, pilotHref, sectionPad, StatusPill, wrap } from "./shared";

const routes = [
  {
    title: "Resource Center",
    text: "The curated entry point for all public guidance types.",
    status: "PUBLISHED",
    href: "/resources",
  },
  {
    title: "FAQs",
    text: "The canonical answer index. This page links to it rather than duplicating it.",
    status: "SEE FAQ BELOW",
    href: faqHref,
  },
  {
    title: "Trust Overview",
    text: "Shared index for privacy, security, reliability and accessibility assurance.",
    status: "PUBLISHED",
    href: "/trust",
  },
  {
    title: "Pilot Program",
    text: "The existing 14-field scoping flow — not re-created on this page.",
    status: "PUBLISHED",
    href: pilotHref,
  },
  {
    title: "Insights & Research",
    text: "Original, dated and sourced operational analysis.",
    status: "RESERVED",
    href: "/resources/insights-research",
  },
];

export function AdjacentRoutes() {
  return (
    <section className={`border-b ${line} bg-white ${sectionPad}`}>
      <div className={wrap}>
        <Reveal>
          <h2 className="text-[clamp(1.6rem,2.6vw,1.75rem)] font-extrabold leading-[1.25] tracking-tight text-[#24163A]">
            Related destinations stay separate from this page.
          </h2>
          <p className="mt-4 max-w-[720px] text-[15px] leading-[1.6] text-[#4A4458]">
            Each publishes only once its own named owner approves specific evidence — nothing here duplicates or
            substitutes for them.
          </p>
        </Reveal>

        <Reveal delay={0.1} className={`mt-6 overflow-hidden rounded-2xl border ${line} ${cream}`}>
          <ul>
            {routes.map((r, i) => (
              <li key={r.title} className={i > 0 ? "border-t border-[#ECE8E0]" : ""}>
                <Link
                  href={r.href}
                  className="flex flex-wrap items-center justify-between gap-3 px-6 py-[18px] transition-colors duration-300 hover:bg-white"
                >
                  <div>
                    <h3 className="font-heading text-[15px] font-bold text-[#24163A]">{r.title}</h3>
                    <p className="mt-0.5 text-[13px] leading-[1.5] text-ink-muted">{r.text}</p>
                  </div>
                  <StatusPill className="px-[11px] py-[5px]">{r.status}</StatusPill>
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
