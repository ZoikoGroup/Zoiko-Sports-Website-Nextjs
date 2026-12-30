import Image from "next/image";
import type { CSSProperties } from "react";
import { GhostButton, PrimaryButton, wrapWide } from "./shared";

/** Staggers the `.reveal` CSS animation, which starts once the preloader lifts. */
const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

export function AcceptableUseHero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#24163A] text-[#F6F5F0]">
      <div
        className={`${wrapWide} grid items-center gap-10 py-14 lg:grid-cols-[minmax(0,539px)_minmax(0,591px)] lg:justify-between lg:gap-[50px] lg:py-[71px]`}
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
            Acceptable Use
            <br />
            Policy
          </h1>

          <div
            className="reveal rounded-[10px] border border-[#F6F5F0]/35 px-[19px] py-[15px]"
            style={delay(200)}
          >
            <p className="text-[15.5px] leading-[25.58px] text-[#F6F5F0]/92">
              <strong className="font-bold text-[#F6F5F0]/92">Scope.</strong> [Approved legal summary of applicability]
            </p>
          </div>

          <div className="reveal flex flex-wrap gap-[12px] pt-[2px]" style={delay(300)}>
            <PrimaryButton href="#clause-02">Read the key rules</PrimaryButton>
            <GhostButton href="#clause-09">Report a concern</GhostButton>
          </div>
        </div>

        <div className="hero-image relative aspect-[591/344.14] w-full overflow-hidden rounded-[16px] bg-[#FCFBF8]">
          <Image
            src="/images/acceptable-use/hero-tennis-serve-prep.webp"
            alt="A tennis player in a white shirt preparing a shot with a blue racket held overhead"
            fill
            priority
            sizes="(min-width: 1024px) 591px, 95vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
