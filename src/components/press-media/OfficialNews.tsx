import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { altBg, Lead, line, sectionPad, SectionTitle, wrap } from "./shared";

export function OfficialNews() {
  return (
    <section className={`border-b ${line} ${altBg} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[720px]">
          <SectionTitle>Official news</SectionTitle>
          <Lead className="mt-4 text-[15px]">
            See published company announcements in the Newsroom when available. This page links to canonical
            announcements rather than reproducing copies in a press kit — Press &amp; Media never hosts a duplicate
            article body.
          </Lead>
        </Reveal>

        <Reveal
          delay={0.1}
          className={`mt-8 flex flex-wrap items-center justify-between gap-4 rounded-xl border ${line} bg-white px-6 py-5`}
        >
          <div>
            <h3 className="font-heading text-[14.5px] font-bold text-[#24163A]">Newsroom</h3>
            <p className="mt-1 text-[13px] leading-[1.55] text-ink-muted">
              Company announcements and media resources, linked only while the editorial program is actively published.
            </p>
          </div>
          <Link
            href="/company/newsroom"
            className="inline-flex h-[44px] items-center justify-center rounded-[10px] border border-[#24163A] px-5 font-heading text-[14px] font-bold text-[#24163A] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#24163A] hover:text-white"
          >
            Visit Newsroom
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
