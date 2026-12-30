import Link from "next/link";
import { line, pageBg, wrapNarrow } from "./shared";

export function InfoCards() {
  return (
    <section className={`${pageBg} pt-[22px] pb-[23px]`}>
      <div className={`${wrapNarrow} grid gap-[24px] md:grid-cols-3`}>
        <article className={`flex flex-col gap-[9.25px] rounded-[16px] border ${line} bg-white p-[27px] md:min-h-[167.25px]`}>
          <h2 className="font-heading text-[22px] font-extrabold text-[#24163A]">What happens next</h2>
          <p className="text-[15px] font-normal leading-[1.65] text-[#4A4458]">
            [Support-approved routing and response
            <br className="hidden xl:block" /> expectations only. No unsupported service
            <br className="hidden xl:block" /> level.]
          </p>
        </article>

        <article className={`flex flex-col gap-[9.375px] rounded-[16px] border ${line} bg-white p-[27px] md:min-h-[167.25px]`}>
          <h2 className="font-heading text-[22px] font-extrabold text-[#24163A]">Feedback privacy</h2>
          <p className="text-[15px] font-normal leading-[1.65] text-[#4A4458]">
            Feedback records are kept to the minimum
            <br className="hidden xl:block" /> needed. See the approved{" "}
            <Link
              href="/legal/privacy-policy"
              className="text-[#24163A] underline underline-offset-2 hover:text-brand-blue"
            >
              Privacy Policy
            </Link>
            .
          </p>
        </article>

        <article className={`flex flex-col gap-[9.375px] rounded-[16px] border ${line} bg-white p-[27px] md:min-h-[167.25px]`}>
          <h2 className="font-heading text-[22px] font-extrabold text-[#24163A]">Escalation</h2>
          <p className="text-[15px] font-normal leading-[1.65] text-[#4A4458]">
            [Only the authorized, jurisdiction-specific
            <br className="hidden xl:block" /> process that applies and can be operated.]
          </p>
        </article>
      </div>
    </section>
  );
}
