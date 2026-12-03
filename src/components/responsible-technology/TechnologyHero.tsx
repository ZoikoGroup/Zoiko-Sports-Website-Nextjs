import Image from "next/image";
import type { CSSProperties } from "react";
import { GhostButton, pilotHref, PrimaryButton, wrap } from "./shared";

/** Staggers the `.reveal` CSS animation, which starts once the preloader lifts. */
const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

export function TechnologyHero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#1f1640] text-white">
      {/* Deep purple top-left fading to bright blue bottom-right */}
      <div className="absolute inset-0 -z-20 bg-[linear-gradient(120deg,#2a1745_0%,#24194a_38%,#20306f_72%,#2a7ad6_100%)]" />
      <div className="absolute -left-40 -top-40 -z-10 h-[420px] w-[420px] rounded-full bg-[#5b3aa8]/30 blur-[100px]" />

      <div className={`${wrap} grid items-center gap-12 py-16 lg:grid-cols-[1fr_536px] lg:gap-14 lg:py-24`}>
        <div className="max-w-[600px]">
          <p className="reveal text-[12px] font-bold uppercase tracking-[0.2em] text-brand-yellow" style={delay(0)}>
            Trust Center · Responsible Technology · Future / Gated
          </p>
          <h1
            className="reveal mt-5 text-[clamp(2.3rem,4.6vw,3.15rem)] font-bold leading-[1.12] tracking-tight"
            style={delay(100)}
          >
            Responsible technology, before any of it ships.
          </h1>
          <p className="reveal mt-6 max-w-[560px] text-[17px] leading-[1.7] text-white/80" style={delay(200)}>
            This is a design-stage guide to how we intend to govern any future AI or automated-decision functionality —
            its scope, its limits and the human authority it can never replace. No current Zoiko Sports AI product,
            model, public feature or published policy is established by this page.
          </p>

          <div className="reveal mt-9 flex flex-wrap gap-4" style={delay(320)}>
            <PrimaryButton href={pilotHref}>Scope a Pilot</PrimaryButton>
            <GhostButton href="#responsible-technology-faq">Read the FAQ</GhostButton>
          </div>
        </div>

        <div className="hero-image relative aspect-[536/353] w-full overflow-hidden rounded-2xl border border-white/10 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.7)]">
          <Image
            src="/images/responsible-technology/hero-javelin-throw.webp"
            alt="A javelin thrower in an orange vest drawing the javelin back at full stretch during a stadium competition"
            fill
            priority
            sizes="(min-width: 1024px) 536px, 95vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
