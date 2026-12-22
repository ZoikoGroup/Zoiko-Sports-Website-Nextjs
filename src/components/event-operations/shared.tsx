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
export const line = "border-[#DEDAD0]";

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

/** Status badge pill matching the Figma status tones (Active, Impact open, Approved, Recorded, Pending). */
export function StateBadge({
  symbol,
  label,
  tone,
}: {
  symbol: string;
  label: string;
  tone: "peach" | "blue" | "green" | "yellow";
}) {
  const tones = {
    peach: "bg-[#FFDEC4]",
    blue: "bg-[#E2ECFC]",
    green: "bg-[#CCECD6]",
    yellow: "bg-[#FDF0BE]",
  } as const;

  return (
    <span
      className={`inline-flex items-center gap-[7px] rounded-full border border-[#24163A] px-3 py-1 text-[12px] font-extrabold text-[#24163A] ${tones[tone]}`}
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
