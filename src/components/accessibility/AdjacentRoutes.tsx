import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { altBg, cream, divider, line, sectionPad, SectionTitle, StatusPill, wrap } from "./shared";

const routes = [
  {
    title: "Trust Overview",
    text: "The shared index for assurance information across privacy, security, reliability and accessibility.",
    status: "Published",
    href: "/trust",
  },
  {
    title: "Privacy",
    text: "Data-handling narrative distinct from the binding Privacy Policy at /legal/privacy.",
    status: "Approval pending",
    href: "/trust/privacy",
  },
  {
    title: "Security",
    text: "Security controls supported by separately approved evidence.",
    status: "Reserved",
    href: "/trust/security",
  },
  {
    title: "Compliance",
    text: "Only named frameworks or attestations actually achieved or formally scoped.",
    status: "Approval pending",
    href: "/trust/compliance",
  },
];

export function AdjacentRoutes() {
  return (
    <section className={`${altBg} ${divider} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal>
          <SectionTitle>Privacy, security and compliance stay separate from this page.</SectionTitle>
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
