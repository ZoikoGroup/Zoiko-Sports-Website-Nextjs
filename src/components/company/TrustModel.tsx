import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { cream, Lead, line, sectionPad, SectionTitle, wrap } from "./shared";

export function TrustModel() {
  return (
    <section className={`bg-white ${sectionPad}`}>
      <div className={`${wrap} grid items-center gap-10 lg:grid-cols-[1fr_390px] lg:gap-16`}>
        <Reveal className="max-w-[620px]">
          <SectionTitle>Trust is part of the product model.</SectionTitle>
          <Lead className="mt-4 text-[15px]">
            A platform that spans organizations must be explicit about boundaries. Security, privacy, data governance
            and accessibility sit in one place for buyer diligence.
          </Lead>
        </Reveal>

        <Reveal delay={0.1} className={`rounded-xl border ${line} ${cream} p-7`}>
          <h3 className="font-heading text-[16px] font-bold text-[#24163A]">Trust Center</h3>
          <p className="mt-3 text-[13.5px] leading-[1.6] text-ink-muted">
            Review our approach to security, privacy, data governance and accessibility.
          </p>
          <Link
            href="/trust"
            className="group relative mt-5 flex h-[44px] items-center justify-center overflow-hidden rounded-[10px] bg-[#FDCF24] px-6 font-heading text-[14px] font-bold text-[#24163A] shadow-[0_10px_24px_-12px_rgba(253,207,36,0.6)] transition-all duration-300 hover:-translate-y-0.5"
          >
            <span className="absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-white/50 transition-all duration-700 group-hover:left-[120%]" />
            <span className="relative">Visit Trust Center</span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
