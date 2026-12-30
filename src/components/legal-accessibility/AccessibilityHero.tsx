import Image from "next/image";
import type { CSSProperties } from "react";
import { GhostButton, PrimaryButton, wrapNarrow } from "./shared";

/** Staggers the `.reveal` CSS animation, which starts once the preloader lifts. */
const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

export function AccessibilityHero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#24163A] text-[#F6F5F0]">
      <div
        className={`${wrapNarrow} grid items-center gap-10 py-14 lg:grid-cols-[minmax(0,524px)_minmax(0,576px)] lg:justify-between lg:gap-[20px] lg:py-[71px]`}
      >
        <div className="space-y-[20px]">
          <p
            className="reveal text-[13px] font-bold uppercase tracking-[0.2308em] text-[#FDCF24]"
            style={delay(0)}
          >
            Legal
          </p>
          <h1
            className="reveal font-heading text-[clamp(2.5rem,4.4vw,3.5rem)] font-extrabold leading-[1.06] tracking-[-0.0179em] text-[#F6F5F0]"
            style={delay(100)}
          >
            Accessibility at Zoiko
            <br />
            Sports
          </h1>
          <p
            className="reveal text-[19px] font-normal leading-[31.34px] text-[#F6F5F0]/92"
            style={delay(200)}
          >
            We want Zoiko Sports to work for everyone. This page explains our accessibility goal, what we have and have
            not reviewed, how to tell us about a barrier. It is not a conformance claim.
          </p>
          <div className="reveal flex flex-wrap gap-[12px] pt-[2px]" style={delay(300)}>
            <PrimaryButton href="#report-barrier">Report a barrier</PrimaryButton>
            <GhostButton href="#accessible-help">Get accessible help</GhostButton>
          </div>
        </div>

        <div className="hero-image relative aspect-[576/324.28] w-full overflow-hidden rounded-[16px] bg-[#FCFBF8]">
          <Image
            src="/images/legal-accessibility/hero-javelin-thrower.webp"
            alt="A track and field athlete in a yellow and white kit preparing to launch a javelin"
            fill
            priority
            sizes="(min-width: 1024px) 576px, 95vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
