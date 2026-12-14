import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { companyHref, contactHref, cream, line, sectionPad, StatusPill, wrap } from "./shared";

// Contact carries no status pill in the design.
const routes: { title: string; text: string; status?: string; href: string }[] = [
  {
    title: "Company Overview",
    text: "What Zoiko Sports is and how it fits within Zoiko.",
    status: "PUBLISHED",
    href: companyHref,
  },
  {
    title: "Newsroom",
    text: "Company announcements and media resources.",
    status: "GATED",
    href: "/company/newsroom",
  },
  {
    title: "Press & Media",
    text: "Press contact and approved brand/media assets.",
    status: "GATED",
    href: "/company/press-media",
  },
  {
    title: "Trust Overview",
    text: "Security, privacy, data governance and accessibility.",
    status: "PUBLISHED",
    href: "/trust",
  },
  { title: "Contact", text: "Route general, corporate and candidate enquiries.", href: contactHref },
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
            A job opening is never a company announcement, a press contact or a commercial pilot request. Each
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
                  {r.status && <StatusPill className="px-[11px] py-[5px]">{r.status}</StatusPill>}
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
