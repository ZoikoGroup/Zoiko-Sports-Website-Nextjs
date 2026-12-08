import Image from "next/image";
import type { CSSProperties } from "react";
import { faqHref, GhostButton, PrimaryButton, releaseHref, wrap } from "./shared";

/** Staggers the `.reveal` CSS animation, which starts once the preloader lifts. */
const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

export function EventsHero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#24163A] text-[#F6F5F0]">
      <div className="absolute inset-0 -z-20 bg-[linear-gradient(140deg,#120B21_0%,#24163A_32%,#1E3468_71%,#2076C9_100%)]" />
      <div className="absolute -left-20 -top-28 -z-10 h-[320px] w-[320px] rounded-full bg-[#7B5CFF]/28 blur-[60px]" />
      <div className="absolute -bottom-40 -right-24 -z-10 h-[420px] w-[420px] rounded-full bg-[#3C8CFF]/30 blur-[75px]" />

      <div className={`${wrap} grid items-center gap-12 py-16 lg:grid-cols-[1fr_536px] lg:gap-14 lg:py-24`}>
        <div className="max-w-[656px]">
          <p
            className="reveal text-[13px] font-bold uppercase tracking-[0.23em] text-[#FDCF24]"
            style={delay(0)}
          >
            Resources · Learn · Gated
          </p>
          <h1
            className="reveal mt-5 text-[clamp(2.35rem,4.5vw,3.25rem)] font-extrabold leading-[1.1] tracking-[-0.01em] text-[#F6F5F0]"
            style={delay(100)}
          >
            Events &amp; Webinars
          </h1>
          <p
            className="reveal mt-6 max-w-[560px] text-[18px] leading-[1.6] text-[#F6F5F0]/82"
            style={delay(200)}
          >
            A conditional destination for confirmed sessions and published event resources about sports-operations
            coordination — not evidence that a live webinar, registration service or speaker program exists today.
          </p>

          <div className="reveal mt-9 flex flex-wrap gap-3.5" style={delay(320)}>
            <PrimaryButton href={faqHref}>Read the FAQ</PrimaryButton>
            <GhostButton href={releaseHref}>See the Release Model</GhostButton>
          </div>

          <p
            className="reveal mt-6 max-w-[540px] text-[13px] font-semibold leading-[1.6] text-[#F6F5F0]/55"
            style={delay(400)}
          >
            An event invitation or attendance record never creates a product login, organizational role or tenant
            access. Venue, safety and competition decisions remain with authorized people.
          </p>
        </div>

        <div className="hero-image relative aspect-[536/445] w-full overflow-hidden rounded-2xl border border-white/12 bg-[#FCFBF8] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.7)]">
          <Image
            src="/images/events-webinars/hero-footballer-scissor-kick-field.webp"
            alt="A footballer in a light blue shirt leaping into a mid-air volley of a red and white ball on a grass field"
            fill
            priority
            sizes="(min-width: 1024px) 536px, 95vw"
            className="object-cover object-center"
          />
        </div>
      </div>
    </section>
  );
}
