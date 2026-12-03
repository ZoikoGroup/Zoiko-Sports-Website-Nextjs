import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { cream, divider, line, sectionPad, SectionTitle, StatusPill, wrap } from "./shared";

// Every adjacent Trust page is built, so each row links.
const routes = [
  {
    title: "Trust Overview",
    text: "The shared index for assurance information across privacy, security, reliability and accessibility.",
    status: "Published",
    href: "/trust",
  },
  {
    title: "Security",
    text: "Security controls supported by separately approved evidence — not an automatic compliance attestation.",
    status: "Reserved",
    href: "/trust/security",
  },
  {
    title: "Privacy",
    text: "Data-handling narrative distinct from the binding Privacy Policy and any DPA.",
    status: "Approval pending",
    href: "/trust/privacy",
  },
  {
    title: "Accessibility",
    text: "One approved accessibility statement — not a blanket WCAG conformance claim.",
    status: "Approval pending",
    href: "/trust/accessibility",
  },
];

export function AdjacentRoutes() {
  return (
    <section className={`bg-white ${divider} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal>
          <SectionTitle>Security, privacy and legal stay separate from this page.</SectionTitle>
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
