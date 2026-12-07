import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { cream, line, sectionPad, StatusPill, wrap } from "./shared";

const routes = [
  {
    title: "Resource Center",
    text: "The curated entry point for all approved public guidance.",
    status: "PUBLISHED",
    href: "/resources",
  },
  {
    title: "FAQs",
    text: "The canonical answer index at /faqs — this page links to it rather than duplicating it.",
    status: "PUBLISHED",
    href: "/resources/faqs",
  },
  {
    title: "Insights & Research",
    text: "Original editorial analysis, published only with a named owner and date.",
    status: "RESERVED",
    href: "/resources/insights-research",
  },
  {
    title: "Developer Documentation",
    text: "Technical reference for interfaces that are actually public.",
    status: "FUTURE",
    href: "/integrations/developer-documentation",
  },
  {
    title: "Pilot Program",
    text: "The one shared, staffed commercial intake every guide CTA routes to.",
    status: "PUBLISHED",
    href: "/solutions/pilot-program",
  },
];

export function AdjacentRoutes() {
  return (
    <section className={`border-b ${line} bg-white ${sectionPad}`}>
      <div className={wrap}>
        <Reveal>
          <h2 className="text-[clamp(1.6rem,2.6vw,1.75rem)] font-extrabold leading-[1.25] tracking-tight text-[#24163A]">
            Resources stays separate from this page.
          </h2>
          <p className="mt-4 max-w-[760px] text-[15px] leading-[1.6] text-[#4A4458]">
            Product Guides never duplicates the Resource Center index, the FAQ answer hub or developer reference. Each
            destination publishes only on its own named owner and evidence.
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
