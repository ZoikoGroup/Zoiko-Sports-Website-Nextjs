import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { wrap } from "./shared";

export function UsageRights() {
  return (
    <section className="relative isolate overflow-hidden bg-[#24163A] py-14 text-[#F6F5F0] lg:py-14">
      <div className={`${wrap} grid items-center gap-10 lg:grid-cols-[1fr_620px] lg:gap-8`}>
        <Reveal className="max-w-[560px] lg:px-8">
          <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#FDCF24]">Usage rights</p>
          <p className="mt-3 text-[14.5px] leading-[1.7] text-[#F6F5F0]/75">
            Any approved logo, photo or document is governed by the rights, attribution and expiry shown with it.
            Possessing a file never implies endorsement, a sublicense or market availability.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="group relative aspect-[620/279] w-full overflow-hidden rounded-[10px]">
          <Image
            src="/images/press-media/rights-tennis-player-diving-reach.webp"
            alt="A tennis player in a red top diving full stretch to reach a ball on a blue court"
            fill
            sizes="(min-width: 1024px) 620px, 95vw"
            className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
          />
        </Reveal>
      </div>
    </section>
  );
}
