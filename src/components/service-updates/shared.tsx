import Image from "next/image";

/** Hero container: 1120px inner width on 1440px viewport (160px side margins). */
export const wrapHero = "mx-auto w-full max-w-[1184px] px-5 sm:px-8";

/** Body container: 1250px inner width on 1440px viewport (100px left margin in Figma). */
export const wrapBody = "mx-auto w-full max-w-[1314px] px-5 sm:px-8";

/** Page canvas background matching Figma. */
export const pageBg = "bg-[#F6F5F0]";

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
    <div className={`group/photo relative overflow-hidden bg-white ${className}`}>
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
