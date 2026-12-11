import Image from "next/image";
import type { CSSProperties } from "react";
import { wrap } from "./shared";

/** Staggers the `.reveal` CSS animation, which starts once the preloader lifts. */
const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

export function PressHero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#24163A] text-[#F6F5F0]">
      <div className="absolute inset-0 -z-20 bg-[linear-gradient(140deg,#120B21_0%,#24163A_32%,#1E3468_71%,#2076C9_100%)]" />
      <div className="absolute -left-20 -top-28 -z-10 h-[320px] w-[320px] rounded-full bg-[#7B5CFF]/28 blur-[60px]" />
      <div className="absolute -bottom-40 -right-24 -z-10 h-[420px] w-[420px] rounded-full bg-[#3C8CFF]/30 blur-[75px]" />

      <div className={`${wrap} grid items-center gap-12 py-16 lg:grid-cols-[1fr_384px] lg:gap-14 lg:py-20`}>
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
            Press &amp; Media
          </h1>
          <p
            className="reveal mt-5 max-w-[700px] font-heading text-[clamp(1.1rem,1.8vw,1.3rem)] font-bold leading-[1.5] text-[#F6F5F0]"
            style={delay(160)}
          >
            Approved company information, current official announcements and permitted media materials for Zoiko
            Sports, a sports technology brand operated by Zoiko Tech Inc., a Zoiko Group company.
          </p>
          <p
            className="reveal mt-5 max-w-[700px] text-[15px] leading-[1.65] text-[#F6F5F0]/75"
            style={delay(220)}
          >
            Availability of downloadable materials and a dedicated press contact depends on publication and rights
            approvals. Sections below are shown only where source-backed and approved; everything else is stated
            plainly as not yet available rather than filled with placeholder content.
          </p>

          <div className="reveal mt-7 flex flex-wrap items-center gap-x-4 gap-y-2" style={delay(320)}>
            <span className="inline-flex items-center rounded-full bg-[#FDCF24] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.06em] text-[#24163A]">
              Content bounded
            </span>
            <span className="text-[13px] text-[#F6F5F0]/55">
              Last reviewed December 9, 2026 · Corporate Communications &amp; Legal evidence owner
            </span>
          </div>
        </div>

        <div className="hero-image relative mx-auto aspect-[384/310] w-full max-w-[384px] overflow-hidden rounded-2xl border border-white/12 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.7)]">
          <Image
            src="/images/press-media/hero-tennis-player-red-dress-lunge.webp"
            alt="A tennis player in a red and white dress lunging low for a backhand on a blue court"
            fill
            priority
            sizes="(min-width: 1024px) 384px, 95vw"
            className="object-cover object-center"
          />
        </div>
      </div>
    </section>
  );
}
