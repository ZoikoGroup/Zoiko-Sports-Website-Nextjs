import Image from "next/image";
import type { CSSProperties } from "react";
import { wrapHero } from "./shared";

/** Staggers the `.reveal` CSS animation, which starts once the preloader lifts. */
const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

export function ServiceUpdatesHero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#24163A] text-[#F6F5F0]">
      <div
        className={`${wrapHero} grid items-center gap-10 py-14 lg:grid-cols-[minmax(0,529px)_minmax(0,581px)] lg:justify-between lg:gap-[10px] lg:py-[71px]`}
      >
        <div>
          <p
            className="reveal text-[13px] font-bold uppercase tracking-[0.2308em] text-[#FDCF24]"
            style={delay(0)}
          >
            Support
          </p>
          <h1
            className="reveal mt-[20px] font-heading text-[clamp(2.5rem,4.4vw,3.5rem)] font-extrabold leading-[1.06] tracking-[-0.0179em] text-[#F6F5F0]"
            style={delay(100)}
          >
            Service Updates
          </h1>
          <p
            className="reveal mt-[20px] text-[19px] font-normal leading-[31.34px] text-[#F6F5F0]/92"
            style={delay(200)}
          >
            Review published notices about planned work and relevant
            <br className="hidden lg:block" /> changes affecting Zoiko Sports services.
          </p>
          <p
            className="reveal mt-[19px] text-[14px] font-normal leading-[21.69px] text-[#F6F5F0]/80"
            style={delay(280)}
          >
            This page is not a live status page and makes no uptime promise.
          </p>
        </div>

        <div className="hero-image relative aspect-[581/220.14] w-full overflow-hidden rounded-[16px] bg-[#FCFBF8] lg:h-[220.14px] lg:aspect-auto">
          <Image
            src="/images/service-updates/hero-football-kick.webp"
            alt="A football player striking a ball on a misty grass pitch"
            fill
            priority
            sizes="(min-width: 1024px) 581px, 95vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
