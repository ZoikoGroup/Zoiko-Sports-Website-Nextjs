import Image from "next/image";
import type { CSSProperties } from "react";
import { GhostButton, pilotHref, PrimaryButton, storyHref, wrap } from "./shared";

/** Staggers the `.reveal` CSS animation, which starts once the preloader lifts. */
const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

export function CompanyHero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#24163A] text-[#F6F5F0]">
      <div className="absolute inset-0 -z-20 bg-[linear-gradient(140deg,#120B21_0%,#24163A_32%,#1E3468_71%,#2076C9_100%)]" />
      <div className="absolute -left-20 -top-28 -z-10 h-[320px] w-[320px] rounded-full bg-[#7B5CFF]/28 blur-[60px]" />
      <div className="absolute -bottom-40 -right-24 -z-10 h-[420px] w-[420px] rounded-full bg-[#3C8CFF]/30 blur-[75px]" />

      <div className={`${wrap} grid items-center gap-12 py-16 lg:grid-cols-[1fr_414px] lg:gap-14 lg:py-24`}>
        <div className="max-w-[720px]">
          <p
            className="reveal text-[13px] font-bold uppercase tracking-[0.23em] text-[#FDCF24]"
            style={delay(0)}
          >
            Company
          </p>
          <h1
            className="reveal mt-5 text-[clamp(2.35rem,4.5vw,3.25rem)] font-extrabold leading-[1.1] tracking-[-0.01em] text-[#F6F5F0]"
            style={delay(100)}
          >
            Company Overview
          </h1>
          <p
            className="reveal mt-5 font-heading text-[clamp(1.1rem,1.8vw,1.35rem)] font-bold leading-[1.4] text-[#F6F5F0]"
            style={delay(160)}
          >
            Building the operating and intelligence layer for connected sport.
          </p>
          <p
            className="reveal mt-5 max-w-[700px] text-[16px] leading-[1.65] text-[#F6F5F0]/82"
            style={delay(220)}
          >
            Zoiko Sports is a sports technology platform being built to help competitions, venues, clubs and the
            organizations around them coordinate operations. Its initial focus is the information, responsibilities and
            decisions surrounding an event — broader intelligence capabilities remain a future direction.
          </p>

          <div className="reveal mt-8 flex flex-wrap gap-3.5" style={delay(320)}>
            <PrimaryButton href={pilotHref}>Scope a Pilot</PrimaryButton>
            <GhostButton href={storyHref}>Read Our Story</GhostButton>
          </div>

          <p className="reveal mt-6 text-[13px] font-semibold text-[#F6F5F0]/55" style={delay(400)}>
            Zoiko Tech Inc. · A Zoiko Group company
          </p>
        </div>

        <div className="hero-image relative mx-auto aspect-[414/519] w-full max-w-[414px] overflow-hidden rounded-2xl border border-white/12 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.7)]">
          <Image
            src="/images/company/hero-tennis-forehand-blue-court.webp"
            alt="A tennis player in a white dress and visor leaping into a forehand on a blue hard court"
            fill
            priority
            sizes="(min-width: 1024px) 414px, 95vw"
            className="object-cover object-center"
          />
        </div>
      </div>
    </section>
  );
}
