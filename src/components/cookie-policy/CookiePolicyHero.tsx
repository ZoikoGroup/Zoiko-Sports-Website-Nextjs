import Image from "next/image";
import type { CSSProperties } from "react";
import { GhostButton, wrap } from "./shared";

/** Staggers the `.reveal` CSS animation, which starts once the preloader lifts. */
const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

export function CookiePolicyHero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#24163A] text-[#F6F5F0]">
      <div className={`${wrap} grid items-center gap-10 py-16 lg:grid-cols-[1fr_591px] lg:gap-12 lg:py-[72px]`}>
        <div className="max-w-[539px]">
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
            Cookie Policy
          </h1>
          <p
            className="reveal mt-5 text-[19px] leading-[1.65] text-[#F6F5F0]/92"
            style={delay(180)}
          >
            Learn which cookies and similar technologies are used on this site and how your available choices work.
          </p>
          <p
            className="reveal mt-4 text-[15px] leading-[1.6] text-[#F6F5F0]/88"
            style={delay(240)}
          >
            <strong className="font-bold text-[#F6F5F0]">Scope.</strong> [Legal-approved technology scope, confirmed
            against deployment]
          </p>

          <div className="reveal mt-5 flex flex-wrap gap-3" style={delay(300)}>
            <GhostButton href="#clause-04">See the technology inventory</GhostButton>
          </div>

          <p
            className="reveal mt-4 text-[13.5px] leading-[1.55] text-[#F6F5F0]/85"
            style={delay(360)}
          >
            The &ldquo;Manage Cookie Preferences&rdquo; button is shown only when the consent tool is live. It never
            points to a placeholder.
          </p>
        </div>

        <div className="hero-image relative aspect-[591/387] w-full overflow-hidden rounded-2xl bg-[#FCFBF8] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.7)]">
          <Image
            src="/images/cookie-policy/hero-tennis-clay-lunge.webp"
            alt="A tennis player in a blue kit leaning forward to return a ball on a clay court"
            fill
            priority
            sizes="(min-width: 1024px) 591px, 95vw"
            className="object-cover object-[50%_28%]"
          />
        </div>
      </div>
    </section>
  );
}
