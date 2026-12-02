import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { altBg, divider, line, policyHref, sectionPad, SectionTitle, StatusPill, wrap } from "./shared";

// Routes that are not yet approved stay unlinked, as the claim states require.
const routes = [
  {
    title: "Trust Overview",
    text: "The shared index for assurance information across privacy, security, reliability and accessibility.",
    status: "Published",
    href: "/trust",
  },
  {
    title: "Privacy",
    text: "Product-specific privacy explanation alongside the Privacy Policy.",
    status: "Approval pending",
  },
  {
    title: "Security",
    text: "Scoped security diligence path, gated separately from data governance.",
    status: "Reserved",
  },
  {
    title: "Privacy Policy",
    text: "The binding legal notice — this guide never substitutes for it.",
    status: "Legal-governed",
    href: policyHref,
  },
];

export function AdjacentRoutes() {
  return (
    <section className={`${altBg} ${divider} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal>
          <SectionTitle>Adjacent Trust and legal routes stay distinct.</SectionTitle>
        </Reveal>

        <Reveal delay={0.1} className={`mt-8 overflow-hidden rounded-xl border ${line} bg-white`}>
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
                    <Link href={r.href} className={`${row} transition-colors duration-300 hover:bg-[#FAF9F5]`}>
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
