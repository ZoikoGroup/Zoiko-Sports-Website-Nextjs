import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

/** Same container as the header and footer, so every section lines up with the logo. */
export const wrap = "mx-auto w-full max-w-[1320px] px-5 sm:px-8";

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
    <div className={`group/photo relative overflow-hidden bg-[#FAF9F4] ${className}`}>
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

/** Outlined button for dark backgrounds. */
export function GhostButton({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex h-[52px] items-center justify-center rounded-[10px] border-2 border-white/75 px-6 font-heading text-[15.5px] font-bold text-[#F6F5F0] transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:text-[#24163A]"
    >
      {children}
    </Link>
  );
}
