import Image from "next/image";
import type { CSSProperties } from "react";
import { GhostButton, PrimaryButton, wrapHero } from "./shared";

/** Staggers the `.reveal` CSS animation, which starts once the preloader lifts. */
const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

export function DpaHero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#24163A] text-[#F6F5F0]">
      <div
        className={`${wrapHero} grid items-center gap-10 py-14 lg:grid-cols-[minmax(0,534px)_minmax(0,586px)] lg:justify-between lg:gap-0 lg:py-[97px]`}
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
            Data Processing
            <br />
            Addendum
          </h1>
          <p
            className="reveal text-[19px] font-normal leading-[31.34px] text-[#F6F5F0]/92"
            style={delay(200)}
          >
            This page helps eligible organizations see whether a data
            <br className="hidden lg:block" /> processing addendum may apply, find the approved version,
            <br className="hidden lg:block" /> and ask for an authorized copy. It is information, not legal
            <br className="hidden lg:block" /> advice, and it does not create a contract.
          </p>
          <div className="reveal flex flex-wrap gap-[12px] pt-[2px]" style={delay(300)}>
            <PrimaryButton href="#request-dpa">Request approved DPA</PrimaryButton>
            <GhostButton href="#applicability">Does this apply to us?</GhostButton>
          </div>
        </div>

        <div className="hero-image relative aspect-[586/304.14] w-full overflow-hidden rounded-[16px] bg-[#FCFBF8]">
          <Image
            src="/images/dpa/hero-discus-stadium.webp"
            alt="A discus thrower in a blue singlet rotating inside a stadium throwing cage at night"
            fill
            priority
            sizes="(min-width: 1024px) 586px, 95vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
