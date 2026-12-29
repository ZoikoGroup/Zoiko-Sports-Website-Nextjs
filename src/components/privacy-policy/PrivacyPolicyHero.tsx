import Image from "next/image";
import type { CSSProperties } from "react";
import { contactHref, GhostButton, PrimaryButton, wrap } from "./shared";

/** Staggers the `.reveal` CSS animation, which starts once the preloader lifts. */
const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

export function PrivacyPolicyHero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#24163A] text-[#F6F5F0]">
      <div className="absolute inset-0 -z-20 bg-[linear-gradient(148deg,#120B21_0%,#24163A_27%,#1E3468_76%,#2076C9_100%)]" />
      <div className="absolute -left-20 -top-28 -z-10 h-[320px] w-[320px] rounded-full bg-[#7B5CFF]/28 blur-[60px]" />
      <div className="absolute -bottom-36 -right-20 -z-10 h-[420px] w-[420px] rounded-full bg-[#3C8CFF]/30 blur-[75px]" />

      <div className={`${wrap} grid items-center gap-10 py-16 lg:grid-cols-[1fr_618px] lg:gap-12 lg:py-20`}>
        <div className="max-w-[562px]">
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
            Privacy Policy
          </h1>
          <p
            className="reveal mt-5 text-[19px] leading-[1.65] text-[#F6F5F0]/90"
            style={delay(180)}
          >
            How information is handled when you visit Zoiko Sports or interact with the services covered by this notice.
          </p>
          <p
            className="reveal mt-5 text-[15px] leading-[1.6] text-[#F6F5F0]/85"
            style={delay(260)}
          >
            <strong className="font-bold text-[#F6F5F0]">Applicability.</strong> This notice applies to [verified
            sites, activities and services].
          </p>

          <div className="reveal mt-6 flex flex-wrap gap-3" style={delay(340)}>
            <PrimaryButton href="#policy-clauses">Jump to the full policy</PrimaryButton>
            <GhostButton href={contactHref}>Contact Privacy Team</GhostButton>
          </div>
        </div>

        <div className="hero-image relative aspect-[618/326] w-full overflow-hidden rounded-[18px] border border-white/12 bg-[#FCFBF8] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.7)]">
          <Image
            src="/images/privacy-policy/hero-volleyball-dive.webp"
            alt="A volleyball player diving horizontally across the court to reach a ball near the sideline"
            fill
            priority
            sizes="(min-width: 1024px) 618px, 95vw"
            className="object-cover object-[50%_70%]"
          />
        </div>
      </div>
    </section>
  );
}
