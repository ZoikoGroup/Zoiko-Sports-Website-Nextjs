import Image from "next/image";
import type { CSSProperties } from "react";
import { GhostButton, PrimaryButton, wrap } from "./shared";

/** Staggers the `.reveal` CSS animation, which starts once the preloader lifts. */
const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

export function CrossOrgHero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#24163A] text-[#F6F5F0]">
      <div className="absolute inset-0 -z-20 bg-[linear-gradient(137deg,#120B21_0%,#24163A_33%,#1E3468_69%,#2076C9_100%)]" />
      <div className="absolute -left-20 -top-28 -z-10 h-[320px] w-[320px] rounded-full bg-[#7B5CFF]/28 blur-[60px]" />
      <div className="absolute -bottom-40 -right-24 -z-10 h-[420px] w-[420px] rounded-full bg-[#3C8CFF]/30 blur-[75px]" />

      <div className={`${wrap} grid items-start gap-12 py-16 lg:grid-cols-[1fr_620px] lg:gap-12 lg:py-22`}>
        <div className="max-w-[620px]">
          <p
            className="reveal text-[13px] font-bold uppercase tracking-[0.23em] text-[#FDCF24]"
            style={delay(0)}
          >
            Solutions / Cross-Organization Coordination
          </p>
          <h1
            className="reveal mt-5 text-[clamp(2.45rem,4.7vw,3.375rem)] font-extrabold leading-[1.08] tracking-[-0.015em] text-[#F6F5F0]"
            style={delay(100)}
          >
            A connected approach to cross-organization event coordination.
          </h1>
          <p
            className="reveal mt-5 max-w-[600px] text-[19px] leading-[1.6] text-[#F6F5F0]/88"
            style={delay(200)}
          >
            Zoiko Sports is being designed to help organizers, venues and clubs align operational context,
            responsibilities and decisions while keeping organization boundaries clear.
          </p>
          <p
            className="reveal mt-4 max-w-[600px] text-[15px] leading-[1.6] text-[#F6F5F0]/80"
            style={delay(280)}
          >
            Organizers, venues and clubs may share operational context while retaining their own responsibilities and
            approval authority.
          </p>

          <div className="reveal mt-8 flex flex-wrap gap-3.5" style={delay(360)}>
            <PrimaryButton href="/pilot">Discuss a coordination challenge</PrimaryButton>
            <GhostButton href="#workflow">
              <span>See a scoped workflow</span>
              <span aria-hidden="true">↓</span>
            </GhostButton>
          </div>

          <p
            className="reveal mt-6 max-w-[560px] text-[13px] font-semibold leading-[1.6] text-[#F6F5F0]/78"
            style={delay(440)}
          >
            Illustrative workflow. No claim of current product availability.
          </p>
        </div>

        <div className="hero-image relative aspect-[620/403] w-full overflow-hidden rounded-[18px] border border-white/12 bg-[#FCFBF8] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.7)]">
          <Image
            src="/images/cross-organization-coordination/hero-badminton-lunge.webp"
            alt="A badminton player in a red jersey lunging forward to strike the shuttlecock"
            fill
            priority
            sizes="(min-width: 1024px) 620px, 95vw"
            className="object-cover object-[50%_15%]"
          />
        </div>
      </div>
    </section>
  );
}
