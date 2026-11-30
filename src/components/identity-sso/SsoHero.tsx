import Image from "next/image";
import type { CSSProperties } from "react";
import { GhostButton, PrimaryButton, wrap } from "./shared";

/** Staggers the `.reveal` CSS animation, which starts once the preloader lifts. */
const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

export function SsoHero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#1f1640] text-white">
      {/* Deep purple top-left fading to bright blue bottom-right */}
      <div className="absolute inset-0 -z-20 bg-[linear-gradient(120deg,#2a1745_0%,#24194a_38%,#20306f_72%,#2a7ad6_100%)]" />
      <div className="absolute -left-40 -top-40 -z-10 h-[420px] w-[420px] rounded-full bg-[#5b3aa8]/30 blur-[100px]" />

      <div className={`${wrap} grid items-center gap-12 py-16 lg:grid-cols-[1fr_536px] lg:gap-14 lg:py-24`}>
        <div className="max-w-[650px]">
          <p className="reveal text-[12px] font-bold uppercase tracking-[0.2em] text-brand-yellow" style={delay(0)}>
            Integrations · Enterprise · Pre-evidence / Gated
          </p>
          <h1
            className="reveal mt-5 text-[clamp(2.3rem,4.6vw,3.15rem)] font-bold leading-[1.12] tracking-tight"
            style={delay(100)}
          >
            Identity connections should respect each organization&apos;s responsibilities.
          </h1>
          <p className="reveal mt-6 max-w-[545px] text-[17px] leading-[1.7] text-white/80" style={delay(200)}>
            Explore how federation could be assessed alongside organization, event and role-based access for
            competition operations. Identity &amp; SSO options are under assessment — supported protocols and
            deployments are not confirmed.
          </p>

          <div className="reveal mt-9 flex flex-wrap gap-4" style={delay(320)}>
            <PrimaryButton href="/pilot?topic=integrations">Discuss Your Identity Requirements</PrimaryButton>
            <GhostButton href="#two-layer-model">See the Two-Layer Model</GhostButton>
          </div>

          <p className="reveal mt-8 max-w-[520px] text-[12.5px] leading-relaxed text-white/55" style={delay(420)}>
            Authentication does not automatically authorize access to another organization&apos;s event records.
          </p>
        </div>

        <div className="hero-image relative aspect-[536/371] w-full overflow-hidden rounded-2xl border border-white/10 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.7)]">
          <Image
            src="/images/sso/hero-baseball-batter.webp"
            alt="A baseball batter in a pinstripe uniform following through on a swing in front of a packed stand"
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
