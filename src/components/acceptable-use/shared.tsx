import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

/** Hero & Jump-to container: 1180px inner width on 1440px viewport (130px side margins). */
export const wrapWide = "mx-auto w-full max-w-[1244px] px-5 sm:px-8";

/** Clauses container: 1142px inner width on 1440px viewport (149px side margins). */
export const wrapBody = "mx-auto w-full max-w-[1206px] px-5 sm:px-8";

/** Shaded section background matching the Figma page canvas. */
export const altBg = "bg-[#F6F5F0]";

/** Card border colour from the design. */
export const line = "border-[#DEDDD0]";

/** Rounded photo with a slow zoom on hover. */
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
    <div className={`group/photo relative overflow-hidden bg-[#C65C5C]/10 ${className}`}>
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

/** Yellow primary button matching Figma hero CTA. */
export function PrimaryButton({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="group relative inline-flex h-[52px] items-center justify-center overflow-hidden rounded-[10px] bg-[#FDCF24] px-[22px] font-heading text-[15.5px] font-bold text-[#24163A] shadow-[0_10px_24px_-10px_rgba(253,207,36,0.6)] transition-all duration-300 hover:-translate-y-0.5"
    >
      <span className="absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-white/50 transition-all duration-700 group-hover:left-[120%]" />
      <span className="relative">{children}</span>
    </Link>
  );
}

/** Outlined button for dark backgrounds. */
export function GhostButton({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex h-[52px] items-center justify-center rounded-[10px] border-2 border-white/75 px-[24px] font-heading text-[15.5px] font-bold text-[#F6F5F0] transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:text-[#24163A]"
    >
      {children}
    </Link>
  );
}
