import Image from "next/image";
import type { CSSProperties } from "react";
import { contactHref, GhostButton, PrimaryButton, wrap } from "./shared";

/** Staggers the `.reveal` CSS animation, which starts once the preloader lifts. */
const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

export function TermsHero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#24163A] text-[#F6F5F0]">
      <div className={`${wrap} grid items-center gap-10 py-16 lg:grid-cols-[1fr_586px] lg:gap-14 lg:py-[72px]`}>
        <div className="max-w-[534px]">
          <p
            className="reveal text-[13px] font-bold uppercase tracking-[0.23em] text-[#FDCF24]"
            style={delay(0)}
          >
            Legal
          </p>
          <h1
            className="reveal mt-5 text-[clamp(2.6rem,5.2vw,3.75rem)] font-extrabold leading-[1.05] tracking-[-0.0167em] text-[#F6F5F0]"
            style={delay(100)}
          >
            Terms of Use
          </h1>

          <div
            className="reveal mt-5 rounded-[10px] border border-[#F6F5F0]/35 px-[19px] py-[15px]"
            style={delay(200)}
          >
            <p className="text-[15.5px] leading-[1.65] text-[#F6F5F0]/92">
              <strong className="font-bold text-[#F6F5F0]">Scope.</strong> [Legal-approved scope statement]
            </p>
          </div>

          <div className="reveal mt-5 flex flex-wrap gap-3" style={delay(300)}>
            <PrimaryButton href="#terms-clauses">Jump to the terms</PrimaryButton>
            <GhostButton href={contactHref}>Contact</GhostButton>
          </div>
        </div>

        <div className="hero-image relative aspect-[586/304] w-full overflow-hidden rounded-2xl bg-[#FCFBF8] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.7)]">
          <Image
            src="/images/terms/hero-speed-skater-corner.webp"
            alt="A short-track speed skater in a green helmet leaning into a high-speed turn on the ice"
            fill
            priority
            sizes="(min-width: 1024px) 586px, 95vw"
            className="object-cover object-[50%_40%]"
          />
        </div>
      </div>
    </section>
  );
}
