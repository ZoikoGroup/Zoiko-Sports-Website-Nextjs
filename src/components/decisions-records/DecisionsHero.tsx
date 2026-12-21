import Image from "next/image";
import type { CSSProperties } from "react";
import { GhostButton, PrimaryButton, wrap } from "./shared";

/** Staggers the `.reveal` CSS animation, which starts once the preloader lifts. */
const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

export function DecisionsHero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#24163A] text-[#F6F5F0]">
      <div className="absolute inset-0 -z-20 bg-[linear-gradient(140deg,#120B21_0%,#24163A_32%,#1E3468_71%,#2076C9_100%)]" />
      <div className="absolute -left-20 -top-28 -z-10 h-[320px] w-[320px] rounded-full bg-[#7B5CFF]/28 blur-[60px]" />
      <div className="absolute -bottom-40 -right-24 -z-10 h-[420px] w-[420px] rounded-full bg-[#3C8CFF]/30 blur-[75px]" />

      <div className={`${wrap} grid items-center gap-12 py-16 lg:grid-cols-[1fr_620px] lg:gap-12 lg:py-24`}>
        <div className="max-w-[620px]">
          <p
            className="reveal text-[13px] font-bold uppercase tracking-[0.23em] text-[#FDCF24]"
            style={delay(0)}
          >
            Platform / Decisions &amp; Records
          </p>
          <h1
            className="reveal mt-5 text-[clamp(2.45rem,4.7vw,3.375rem)] font-extrabold leading-[1.08] tracking-[-0.015em] text-[#F6F5F0]"
            style={delay(100)}
          >
            Decisions and records for coordinated sports operations.
          </h1>
          <p
            className="reveal mt-5 max-w-[600px] text-[19px] leading-[1.6] text-[#F6F5F0]/86"
            style={delay(200)}
          >
            Zoiko Sports is being designed to connect event coordination with the information and responsibilities
            behind changes.
          </p>
          <p
            className="reveal mt-4 max-w-[580px] text-[15px] leading-[1.6] text-[#F6F5F0]/78"
            style={delay(280)}
          >
            The relevant sports and venue authorities remain responsible for decisions and safety requirements.
          </p>

          <div className="reveal mt-8 flex flex-wrap gap-3.5" style={delay(360)}>
            <PrimaryButton href="/pilot">Discuss a scoped pilot</PrimaryButton>
            <GhostButton href="#example">
              <span>See the worked example</span>
              <span aria-hidden="true">↓</span>
            </GhostButton>
          </div>
        </div>

        <div className="hero-image relative aspect-[620/346] w-full overflow-hidden rounded-[18px] border border-white/12 bg-[#FCFBF8] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.7)]">
          <Image
            src="/images/decisions-records/hero-high-jump-bar.webp"
            alt="A high jumper in a red uniform clearing the yellow crossbar backwards"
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
