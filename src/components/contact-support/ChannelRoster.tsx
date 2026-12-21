import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { contactHref, Lead, line, sectionPad, SectionTitle, wrap } from "./shared";

const issueTypes = ["Account access", "Product guidance", "Service question", "Other"];

const inlineLink = "font-bold text-[#24163A] underline underline-offset-2 hover:text-brand-blue";

export function ChannelRoster() {
  return (
    <section className={`border-b ${line} bg-white ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[760px]">
          <SectionTitle>Issue types and the current channel roster.</SectionTitle>
          <Lead className="mt-3.5">
            Only categories actually handled are shown, and only a monitored channel is ever listed as an active route —
            never an invented email, phone number or chat.
          </Lead>
        </Reveal>

        <Reveal delay={0.1} className="mt-9 flex flex-wrap items-center gap-2">
          <span className="mr-1.5 text-[11px] font-bold uppercase tracking-[0.08em] text-[#9C96A8]">
            Approved issue types
          </span>
          {issueTypes.map((t) => (
            <span
              key={t}
              className={`rounded-full border ${line} bg-[#F6F5F0] px-3.5 py-[7px] font-heading text-[13px] font-semibold text-[#24163A]`}
            >
              {t}
            </span>
          ))}
        </Reveal>

        <Reveal delay={0.2} className="mt-8">
          <div className="rounded-2xl border border-dashed border-[#CFCAB8] bg-[#F6F5F0] px-6 py-7 sm:px-8">
            <span className="inline-flex rounded-full bg-[#ECE9E1] px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.06em] text-[#9C96A8]">
              No active support channel today
            </span>
            <p className="mt-4 max-w-[620px] text-[15.5px] leading-[1.6] text-[#4A4458]">
              No channel currently has staffing evidence, published hours and a tested, owned destination. An honest
              empty roster is the deliberate default — no placeholder email or phone is published as proof of a live
              service.
            </p>
            <p className="mt-4 max-w-[620px] text-[13.5px] leading-[1.6] text-[#9C96A8]">
              General question instead of a support issue? Use{" "}
              <Link href={contactHref} className={inlineLink}>
                Contact
              </Link>{" "}
              once it is separately monitored. Looking for guidance or live status instead? See{" "}
              <Link href="/resources/product-guides" className={inlineLink}>
                Product Guides
              </Link>{" "}
              or{" "}
              <Link href="/status" className={inlineLink}>
                System Status
              </Link>
              .
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.25} className="mt-10">
          <h3 className="font-heading text-[14px] font-bold text-[#24163A]">Coverage hours</h3>
          <p className="mt-1 text-[13.5px] leading-[1.55] text-ink-muted">
            Shown only with a real, owned schedule — time zone, days and holiday exceptions. Hours are never inferred from
            an office location, and 24/7 coverage is never implied.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
