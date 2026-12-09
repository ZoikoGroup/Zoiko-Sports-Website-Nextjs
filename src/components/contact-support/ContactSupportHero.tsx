import Image from "next/image";
import type { CSSProperties } from "react";
import { faqHref, GhostButton, modesHref, PrimaryButton, wrap } from "./shared";

/** Staggers the `.reveal` CSS animation, which starts once the preloader lifts. */
const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

export function ContactSupportHero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#24163A] text-[#F6F5F0]">
      <div className="absolute inset-0 -z-20 bg-[linear-gradient(140deg,#120B21_0%,#24163A_32%,#1E3468_71%,#2076C9_100%)]" />
      <div className="absolute -left-20 -top-28 -z-10 h-[320px] w-[320px] rounded-full bg-[#7B5CFF]/28 blur-[60px]" />
      <div className="absolute -bottom-40 -right-24 -z-10 h-[420px] w-[420px] rounded-full bg-[#3C8CFF]/30 blur-[75px]" />

      <div className={`${wrap} grid items-center gap-12 py-16 lg:grid-cols-[1fr_536px] lg:gap-14 lg:py-24`}>
        <div className="max-w-[656px]">
          <p
            className="reveal text-[13px] font-bold uppercase tracking-[0.23em] text-[#FDCF24]"
            style={delay(0)}
          >
            Resources · Get Help · Gated
          </p>
          <h1
            className="reveal mt-5 text-[clamp(2.35rem,4.5vw,3.25rem)] font-extrabold leading-[1.1] tracking-[-0.01em] text-[#F6F5F0]"
            style={delay(100)}
          >
            Contact support for authenticated and contracted customers.
          </h1>
          <p
            className="reveal mt-6 max-w-[560px] text-[18px] leading-[1.6] text-[#F6F5F0]/82"
            style={delay(200)}
          >
            Support access depends on your organization, agreement and the channels available for your service. This
            destination operates only after Zoiko Sports verifies staffed intake, eligible markets, authentication and
            entitlement — a wireframe is never evidence that it is live.
          </p>

          <div className="reveal mt-9 flex flex-wrap gap-3.5" style={delay(320)}>
            <PrimaryButton href={modesHref}>Read the Publication Modes</PrimaryButton>
            <GhostButton href={faqHref}>Read the FAQ</GhostButton>
          </div>

          <p
            className="reveal mt-6 max-w-[540px] text-[13px] font-semibold leading-[1.6] text-[#F6F5F0]/55"
            style={delay(400)}
          >
            Not an emergency line, an unstaffed email form, a ticket portal or a second copy of the commercial pilot
            request. Publication is a separate operational decision.
          </p>
        </div>

        <div className="hero-image relative aspect-[536/409] w-full overflow-hidden rounded-2xl border border-white/12 bg-[#FCFBF8] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.7)]">
          <Image
            src="/images/contact-support/hero-javelin-thrower-red-top-release.webp"
            alt="A javelin thrower in a red long-sleeve top driving forward to release the javelin on an outdoor track"
            fill
            priority
            sizes="(min-width: 1024px) 536px, 95vw"
            className="object-cover object-center"
          />
        </div>
      </div>
    </section>
  );
}
