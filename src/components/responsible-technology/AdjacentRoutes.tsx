import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { cream, divider, line, sectionPad, SectionTitle, StatusPill, wrap } from "./shared";

// Each built Trust page links; the cream list box matches the design.
const routes = [
  {
    title: "Trust Overview",
    text: "The shared index for assurance information across privacy, security, reliability and accessibility.",
    status: "Published",
    href: "/trust",
  },
  {
    title: "Data Governance",
    text: "Organizational access, record stewardship and lifecycle claim register — a separate gated guide.",
    status: "Design preview",
    href: "/trust/data-governance",
  },
  {
    title: "Privacy",
    text: "Product-specific privacy explanation alongside the Privacy Policy.",
    status: "Approval pending",
    href: "/trust/privacy",
  },
  {
    title: "Security",
    text: "Scoped security diligence path, gated separately from technology governance.",
    status: "Reserved",
    href: "/trust/security",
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
            {routes.map((r, i) => (
              <li key={r.title} className={i > 0 ? `border-t ${line}` : ""}>
                <Link
                  href={r.href}
                  className="flex items-center justify-between gap-6 px-6 py-4 transition-colors duration-300 hover:bg-white"
                >
                  <div>
                    <h3 className="font-heading text-[15px] font-semibold text-ink">{r.title}</h3>
                    <p className="mt-1 text-[13px] leading-[1.55] text-ink-muted">{r.text}</p>
                  </div>
                  <StatusPill>{r.status}</StatusPill>
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
