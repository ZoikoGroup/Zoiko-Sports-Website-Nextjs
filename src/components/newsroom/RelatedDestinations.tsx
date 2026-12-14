import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { cream, line, sectionPad, StatusPill, wrap } from "./shared";

const routes = [
  {
    title: "Press & Media",
    text: "Press contact and approved brand/media assets — a separately gated destination.",
    status: "GATED",
    href: "/company/press-media",
  },
  {
    title: "Release Notes",
    text: "A verified history of shipped product changes, kept separate from company news.",
    status: "GATED",
    href: "/resources/release-notes",
  },
  {
    title: "Insights & Research",
    text: "Original analysis and research, distinct from dated announcements.",
    status: "GATED",
    href: "/resources/insights-research",
  },
  {
    title: "Customer Stories",
    text: "Customer-permission proof points, never presented as verified by appearing in company news.",
    status: "GATED",
    href: "/resources/customer-stories",
  },
  {
    title: "Company Overview",
    text: "What Zoiko Sports is and how it fits within Zoiko.",
    status: "PUBLISHED",
    href: "/company",
  },
];

export function RelatedDestinations() {
  return (
    <section className={`border-b ${line} bg-white ${sectionPad}`}>
      <div className={wrap}>
        <Reveal>
          <h2 className="text-[clamp(1.6rem,2.6vw,1.75rem)] font-extrabold leading-[1.25] tracking-tight text-[#24163A]">
            Related destinations stay separate from this page.
          </h2>
          <p className="mt-4 max-w-[760px] text-[15px] leading-[1.6] text-[#4A4458]">
            A company announcement is never a press kit, a product changelog or a customer-permission story. Each
            destination publishes only once its own named owner approves specific evidence.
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
