import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { contactHref, cream, line, pilotHref, sectionPad, StatusPill, wrap } from "./shared";

const routes = [
  {
    title: "Contact",
    text: "General company inquiries — never a support case receipt.",
    status: "PUBLISHED",
    href: contactHref,
  },
  {
    title: "Product Guides",
    text: "Workflow documentation for released product scope.",
    status: "GATED",
    href: "/resources/product-guides",
  },
  {
    title: "System Status",
    text: "Live operational health and incidents, kept separate from support cases.",
    status: "GATED",
    href: "/status",
  },
  {
    title: "Pilot Program",
    text: "The commercial pathway for prospects — never a substitute for support intake.",
    status: "PUBLISHED",
    href: pilotHref,
  },
  {
    title: "Trust Overview",
    text: "Security, privacy and accessibility assurance — binding commitments live there.",
    status: "PUBLISHED",
    href: "/trust",
  },
];

export function AdjacentRoutes() {
  return (
    <section className={`border-b ${line} bg-white ${sectionPad}`}>
      <div className={wrap}>
        <Reveal>
          <h2 className="text-[clamp(1.6rem,2.6vw,1.75rem)] font-extrabold leading-[1.25] tracking-tight text-[#24163A]">
            Related destinations stay separate from support.
          </h2>
          <p className="mt-4 max-w-[760px] text-[15px] leading-[1.6] text-[#4A4458]">
            A general inquiry is never a support case, a help article is never a substitute for a case, and a status
            page is never support. Each destination publishes only once its own named owner approves specific evidence.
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
