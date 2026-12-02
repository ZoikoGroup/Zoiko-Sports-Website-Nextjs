import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { cream, divider, line, policyHref, sectionPad, SectionTitle, StatusPill, wrap } from "./shared";

// Reserved routes stay unlinked until they are published, as the claim states require.
const routes = [
  {
    title: "Trust Overview",
    text: "The shared index for assurance information across privacy, security, reliability and accessibility.",
    status: "Published",
    href: "/trust",
  },
  {
    title: "Privacy Policy",
    text: "The binding legal notice — this guide never substitutes for it.",
    status: "Legal-governed",
    href: policyHref,
  },
  {
    title: "Security",
    text: "Scoped security diligence path, gated separately from privacy.",
    status: "Reserved",
  },
  {
    title: "Data Governance",
    text: "Ownership, permitted use, retention and deletion principles.",
    status: "Reserved",
  },
];

export function AdjacentRoutes() {
  return (
    <section className={`bg-white ${divider} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal>
          <SectionTitle>Adjacent Trust and legal routes stay distinct.</SectionTitle>
        </Reveal>

        <Reveal delay={0.1} className={`mt-8 overflow-hidden rounded-xl border ${line} ${cream}`}>
          <ul>
            {routes.map((r, i) => {
              const body = (
                <>
                  <div>
                    <h3 className="font-heading text-[15px] font-semibold text-ink">{r.title}</h3>
                    <p className="mt-1 text-[13px] leading-[1.55] text-ink-muted">{r.text}</p>
                  </div>
                  <StatusPill>{r.status}</StatusPill>
                </>
              );
              const row = "flex items-center justify-between gap-6 px-6 py-4";
              return (
                <li key={r.title} className={i > 0 ? `border-t ${line}` : ""}>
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
