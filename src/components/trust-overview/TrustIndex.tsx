import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { cream, divider, Lead, line, sectionPad, SectionTitle, StatusPill, wrap } from "./shared";

const routes = [
  { title: "Trust Overview", text: "This page — the shared index for assurance information.", status: "Published", href: "/trust" },
  { title: "Security", text: "Scoped security review path for diligence requests.", status: "Reserved", href: "/trust/security" },
  { title: "Privacy", text: "Product-specific privacy explanation alongside the Privacy Policy.", status: "Approval pending", href: "/trust/privacy" },
  { title: "Data Governance", text: "Ownership, permitted use, retention and deletion principles.", status: "Reserved", href: "/trust/data-governance" },
  { title: "Reliability", text: "Supported architecture and operating commitments.", status: "Reserved", href: "/trust/reliability" },
  { title: "System Status", text: "Live operational status, once monitoring and on-call ownership exist.", status: "Reserved", href: "/status" },
  { title: "Business Continuity", text: "Resilience posture, pending agreed evidence.", status: "Reserved", href: "/trust/business-continuity" },
  { title: "Accessibility", text: "Published statement and an accessible contact path.", status: "Approval pending", href: "/trust/accessibility" },
  { title: "Compliance", text: "Named frameworks only once actually achieved or formally scoped.", status: "Reserved", href: "/trust/compliance" },
  { title: "Responsible Technology", text: "How AI assists without holding decision authority.", status: "Future", href: "/trust/responsible-technology" },
];

export function TrustIndex() {
  return (
    <section className={`bg-white ${divider} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[780px]">
          <SectionTitle>The Trust Center index.</SectionTitle>
          <Lead className="mt-4">
            Every route below shares the same canonical overview. Reserved routes publish only once their named owner
            signs off on specific evidence — a reserved label is not a dead link.
          </Lead>
        </Reveal>

        <Reveal delay={0.1} className={`mt-9 overflow-hidden rounded-xl border ${line} ${cream}`}>
          <ul>
            {routes.map((r, i) => (
              <li key={r.title} className={i > 0 ? `border-t ${line}` : ""}>
                <Link
                  href={r.href}
                  aria-current={r.href === "/trust" ? "page" : undefined}
                  className="group flex items-center justify-between gap-4 px-6 py-[18px] transition-colors duration-300 hover:bg-white"
                >
                  <span>
                    <span className="block font-heading text-[14px] font-semibold text-ink transition-colors duration-300 group-hover:text-brand-blue">
                      {r.title}
                    </span>
                    <span className="mt-0.5 block text-[12.5px] leading-[1.5] text-ink-muted">{r.text}</span>
                  </span>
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
