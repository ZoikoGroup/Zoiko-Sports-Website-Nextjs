import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { cream, line, sectionPad, StatusPill, wrap } from "./shared";

const routes = [
  {
    title: "Trust Overview",
    text: "The shared index for assurance information across privacy, security, reliability and accessibility.",
    status: "PUBLISHED",
    href: "/trust",
  },
  {
    title: "System Status",
    text: "Live operational status, linked here only once independently monitored and accurate.",
    status: "RESERVED",
    href: "/status",
  },
  {
    title: "Business Continuity",
    text: "Interruption responsibility boundaries and resilience material, gated on its own evidence.",
    status: "RESERVED",
    href: "/trust/business-continuity",
  },
  {
    title: "Security",
    text: "Security controls supported by separately approved evidence.",
    status: "RESERVED",
    href: "/trust/security",
  },
  {
    title: "Privacy",
    text: "Data-handling narrative distinct from the binding Privacy Policy.",
    status: "APPROVAL PENDING",
    href: "/trust/privacy",
  },
  {
    title: "Data Governance",
    text: "Ownership, permitted use, retention and deletion principles.",
    status: "RESERVED",
    href: "/trust/data-governance",
  },
];

export function AdjacentRoutes() {
  return (
    <section className={`border-b ${line} bg-white ${sectionPad}`}>
      <div className={wrap}>
        <Reveal>
          <h2 className="text-[clamp(1.6rem,2.6vw,1.75rem)] font-extrabold leading-[1.25] tracking-tight text-[#24163A]">
            System Status, Business Continuity and Security stay separate from this page.
          </h2>
          <p className="mt-4 max-w-[720px] text-[15px] leading-[1.6] text-[#4A4458]">
            A reliability explanation never duplicates or substitutes for these destinations. Each publishes only once
            its own named owner approves specific evidence.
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
                  <Link href={r.href} className={`${row} transition-colors duration-300 hover:bg-white`}>
                    {body}
                  </Link>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
