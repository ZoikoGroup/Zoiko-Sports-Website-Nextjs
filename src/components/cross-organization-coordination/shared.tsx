import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

/** Same container as the header and footer, so every section lines up with the logo. */
export const wrap = "mx-auto w-full max-w-[1320px] px-5 sm:px-8";

/** Vertical rhythm shared by the light content sections. */
export const sectionPad = "py-14 lg:py-20";

/** Shaded section background matching the Figma page canvas. */
export const altBg = "bg-[#F6F5F0]";

/** Card border colour from the design. */
export const line = "border-[#DEDDD0]";

/** Thin rule at the top of each light section, as in the design. */
export const divider = `border-t ${line}`;

export function SectionTitle({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <h2
      className={`text-[clamp(1.8rem,3.3vw,2.375rem)] font-extrabold leading-[1.15] tracking-tight text-[#24163A] ${className}`}
    >
      {children}
    </h2>
  );
}

export function Lead({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`text-[16px] leading-[1.65] text-[#4A4458] ${className}`}>{children}</p>;
}

/** Rounded photo with a slow zoom on hover. Fills its parent, which sets the size. */
export function Photo({
  src,
  alt,
  sizes,
  className = "",
  imgClassName = "object-center",
  priority,
}: {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}) {
  return (
    <div className={`group/photo relative overflow-hidden rounded-2xl bg-black/5 ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className={`object-cover transition-transform duration-[1200ms] ease-out group-hover/photo:scale-105 ${imgClassName}`}
      />
    </div>
  );
}

export type PillTone = "white" | "blue" | "yellow" | "green" | "red" | "neutral";

const pillTones: Record<PillTone, string> = {
  white: "bg-white",
  blue: "bg-[#E2ECFC]",
  yellow: "bg-[#FDF0BE]",
  green: "bg-[#CCECD6]",
  red: "bg-[#F6C8C8]",
  neutral: "bg-[#ECE8E0]",
};

/** Status / permission pill matching the Figma border and palette. */
export function StatusPill({
  symbol,
  label,
  tone,
  compact = false,
}: {
  symbol: string;
  label: string;
  tone: PillTone;
  compact?: boolean;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full border border-[#24163A] font-extrabold text-[#24163A] ${
        compact ? "gap-1.5 px-[11px] py-[3px] text-[12.5px]" : "gap-[7px] px-3 py-1 text-[12px]"
      } ${pillTones[tone]}`}
    >
      <span aria-hidden="true">{symbol}</span>
      <span>{label}</span>
    </span>
  );
}

/** Yellow primary button with a light sweep on hover. */
export function PrimaryButton({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="group relative inline-flex h-[52px] items-center justify-center gap-2.5 overflow-hidden rounded-[10px] bg-[#FDCF24] px-[26px] font-heading text-[16px] font-bold text-[#24163A] shadow-[0_10px_24px_-10px_rgba(253,207,36,0.6)] transition-all duration-300 hover:-translate-y-0.5"
    >
      <span className="absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-white/50 transition-all duration-700 group-hover:left-[120%]" />
      <span className="relative inline-flex items-center gap-2.5">{children}</span>
    </Link>
  );
}

/** Outlined button for dark backgrounds. */
export function GhostButton({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex h-[52px] items-center justify-center gap-2.5 rounded-[10px] border border-white/75 px-[26px] font-heading text-[16px] font-bold text-[#F6F5F0] transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:text-[#24163A]"
    >
      {children}
    </Link>
  );
}
