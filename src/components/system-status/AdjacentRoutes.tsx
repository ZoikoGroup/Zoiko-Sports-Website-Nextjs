import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { cream, line, sectionPad, StatusPill, wrap } from "./shared";

// Routes that are not yet built stay unlinked, as the claim states require.
const routes = [
  {
    title: "Trust Overview",
    text: "The shared index for assurance information across privacy, security, reliability and accessibility.",
    status: "PUBLISHED",
    href: "/trust",
  },
  {
    title: "Reliability",
    text: "Supported architecture and operating commitments, reviewed separately from this page.",
    status: "RESERVED",
    href: "/trust/reliability",
  },
  {
    title: "Business Continuity",
    text: "Interruption responsibility boundaries and resilience material, gated on its own evidence.",
    status: "RESERVED",
    href: "/trust/business-continuity",
  },
  {
    title: "API Status",
    text: "A separate future/gated developer-interface destination, never merged with this page’s telemetry.",
    status: "RESERVED",
    href: "/integrations/api-status",
  },
  {
    title: "Security",
    text: "Security controls supported by separately approved evidence.",
    status: "RESERVED",
    href: "/trust/security",
  },
];

export function AdjacentRoutes() {
  return (
    <section className={`border-b ${line} bg-white ${sectionPad}`}>
      <div className={wrap}>
        <Reveal>
          <h2 className="text-[clamp(1.6rem,2.6vw,1.75rem)] font-extrabold leading-[1.25] tracking-tight text-[#24163A]">
            API Status, Reliability and Business Continuity stay separate from this page.
          </h2>
          <p className="mt-4 max-w-[720px] text-[15px] leading-[1.6] text-[#4A4458]">
            System Status is never merged with these destinations or with the Service Updates utility. Each publishes
            only once its own named owner approves specific evidence.
          </p>
        </Reveal>

        <Reveal delay={0.1} className={`mt-6 overflow-hidden rounded-2xl border ${line} ${cream}`}>
          <ul>
            {routes.map((r, i) => {
              const body = (
                <>
                  <div>
                    <h3 className="font-heading text-[15px] font-bold text-[#24163A]">{r.title}</h3>
                    <p className="mt-0.5 text-[13px] leading-[1.5] text-ink-muted">{r.text}</p>
                  </div>
                  <StatusPill className="px-[11px] py-[5px]">{r.status}</StatusPill>
                </>
              );
              const row = "flex flex-wrap items-center justify-between gap-3 px-6 py-[18px]";
              return (
                <li key={r.title} className={i > 0 ? "border-t border-[#ECE8E0]" : ""}>
                  {r.href ? (
                    <Link href={r.href} className={`${row} transition-colors duration-300 hover:bg-white`}>
                      {body}
                    </Link>
                  ) : (
                    <div className={row}>{body}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
