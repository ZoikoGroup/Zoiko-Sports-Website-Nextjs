import { Reveal } from "@/components/ui/Reveal";
import { line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

export function MapsNote() {
  return (
    <section className={`border-b ${line} bg-white ${sectionPad}`}>
      <div className={`${wrap} grid items-center gap-10 lg:grid-cols-[1fr_300px] lg:gap-24`}>
        <Reveal className="max-w-[780px]">
          <SectionTitle className="!text-[clamp(1.5rem,2.4vw,1.75rem)]">A note on maps and global reach</SectionTitle>
          <p className="mt-4 text-[14.5px] leading-[1.75] text-[#4A4458]">
            This page intentionally shows no world map, country count, service-availability choropleth or regional
            office directory. Two office facts do not establish worldwide operations, and a visual map would imply more
            geographic coverage than is currently evidenced. A market-availability section will appear here only once
            backed by separate, written Commercial, Legal and Operations evidence for each region named.
          </p>
        </Reveal>

        <Reveal delay={0.15} className="mx-auto w-full max-w-[300px]">
          <Photo
            src="/images/global-presence/maps-baseball-pitcher-grey-uniform-follow-through.webp"
            alt="A baseball pitcher in a grey uniform following through low, back leg raised high behind him"
            sizes="300px"
            className="aspect-[300/151] w-full rounded-[8px]"
          />
        </Reveal>
      </div>
    </section>
  );
}
