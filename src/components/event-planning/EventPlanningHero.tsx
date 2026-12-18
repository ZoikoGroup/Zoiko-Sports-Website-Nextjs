import Image from "next/image";
import type { CSSProperties } from "react";
import { GhostButton, pilotHref, PrimaryButton, stepsId, wrap } from "./shared";

/** Staggers the `.reveal` CSS animation, which starts once the preloader lifts. */
const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

export function EventPlanningHero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#24163A] text-[#F6F5F0]">
      <div className="absolute inset-0 -z-20 bg-[linear-gradient(140deg,#120B21_0%,#24163A_32%,#1E3468_71%,#2076C9_100%)]" />
      <div className="absolute -left-20 -top-28 -z-10 h-[320px] w-[320px] rounded-full bg-[#7B5CFF]/28 blur-[60px]" />
      <div className="absolute -bottom-40 -right-24 -z-10 h-[420px] w-[420px] rounded-full bg-[#3C8CFF]/30 blur-[75px]" />

      <div className={`${wrap} grid items-center gap-12 py-16 lg:grid-cols-[1fr_minmax(0,620px)] lg:gap-14 lg:py-24`}>
        <div className="max-w-[600px]">
          <p
            className="reveal text-[13px] font-bold uppercase tracking-[0.23em] text-[#FDCF24]"
            style={delay(0)}
          >
            Platform / Event planning
          </p>
          <h1
            className="reveal mt-5 text-[clamp(2.35rem,4.5vw,3.25rem)] font-extrabold leading-[1.13] tracking-[-0.01em] text-[#F6F5F0]"
            style={delay(100)}
          >
            Plan events with the organizations responsible for delivery.
          </h1>
          <p
            className="reveal mt-5 max-w-[540px] text-[17px] leading-[1.7] text-[#F6F5F0]/82"
            style={delay(220)}
          >
            Zoiko Sports is being designed to connect fixture context, responsibilities and venue preparation so teams can
            plan across organizational boundaries.
          </p>

          <div className="reveal mt-8 flex flex-wrap gap-3.5" style={delay(320)}>
            <PrimaryButton href={pilotHref}>Discuss a pilot</PrimaryButton>
            <GhostButton href={`#${stepsId}`}>
              See how planning connects
              <span aria-hidden className="ml-2.5 inline-block transition-transform duration-300 group-hover:translate-y-0.5">
                ↓
              </span>
            </GhostButton>
          </div>
        </div>

        <div className="hero-image relative mx-auto aspect-[620/386] w-full max-w-[620px] overflow-hidden rounded-2xl border border-white/12 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.7)]">
          <Image
            src="/images/event-planning/hero-volleyball-player-spike-arena-lights.webp"
            alt="A volleyball player in a red number 8 jersey leaping to spike the ball beneath arena lights"
            fill
            priority
            sizes="(min-width: 1024px) 620px, 95vw"
            className="object-cover object-center"
          />
        </div>
      </div>
    </section>
  );
}
