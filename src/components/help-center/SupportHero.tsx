import Image from "next/image";
import type { CSSProperties } from "react";
import { wrapHero } from "./shared";

/** Staggers the `.reveal` CSS animation, which starts once the preloader lifts. */
const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

export function SupportHero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#24163A] text-[#F6F5F0]">
      <div
        className={`${wrapHero} grid items-center gap-10 py-14 lg:grid-cols-[minmax(0,544px)_minmax(0,596px)] lg:justify-between lg:gap-[20px] lg:py-[71px]`}
      >
        <div className="space-y-[20px]">
          <p
            className="reveal text-[13px] font-bold uppercase tracking-[0.2308em] text-[#FDCF24]"
            style={delay(0)}
          >
            Support
          </p>
          <h1
            className="reveal font-heading text-[clamp(2.5rem,4.4vw,3.5rem)] font-extrabold leading-[1.06] tracking-[-0.0179em] text-[#F6F5F0]"
            style={delay(100)}
          >
            Help with Zoiko
            <br />
            Sports
          </h1>
          <p
            className="reveal text-[19px] font-normal leading-[31.34px] text-[#F6F5F0]/92"
            style={delay(200)}
          >
            Find guidance on competition and venue coordination, or explore the next appropriate support step.
          </p>
        </div>

        <div className="hero-image relative aspect-[596/215.28] w-full overflow-hidden rounded-[16px] bg-[#FCFBF8] lg:h-[215.28px] lg:aspect-auto">
          <Image
            src="/images/help-center/hero-taekwondo-kick.webp"
            alt="Two taekwondo athletes competing with a high kick as the referee watches"
            fill
            priority
            sizes="(min-width: 1024px) 596px, 95vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
