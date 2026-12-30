import Link from "next/link";
import { pageBg, wrapCta } from "./shared";

export function DpaCtaBanner() {
  return (
    <section className={pageBg}>
      <div className={wrapCta}>
        <div className="flex flex-col items-start gap-[24px] rounded-[16px] bg-[#F1EEF8] px-6 py-[28px] sm:px-[32px]">
          <div className="space-y-[8px]">
            <h2 className="font-heading text-[32px] font-extrabold leading-[1.2] text-[#24163A]">
              Questions about data processing?
            </h2>
            <p className="text-[15.5px] font-normal leading-[25.56px] text-[#24163A]">
              Contact [monitored legal and commercial route]. We do not give individual legal advice.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-[10px] bg-[#24163A] px-[22px] py-[13.5px] font-heading text-[15.5px] font-bold text-[#F6F5F0] transition-colors duration-200 hover:bg-[#362256]"
          >
            Contact us
          </Link>
        </div>
      </div>
    </section>
  );
}
