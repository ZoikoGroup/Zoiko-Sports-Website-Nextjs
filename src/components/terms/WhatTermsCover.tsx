import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { altBg, line, wrap } from "./shared";

const coverageAreas = [
  "Public website",
  "Account portal",
  "Products and services",
  "Pilots",
];

export function WhatTermsCover() {
  return (
    <section className={`${altBg} pt-11 pb-8 lg:pt-12 lg:pb-10`}>
      <div className={wrap}>
        <Reveal className="max-w-[780px]">
          <h2 className="font-heading text-[24px] font-extrabold leading-[1.25] text-[#24163A]">
            What these terms cover
          </h2>
          <p className="mt-2 text-[14px] leading-[1.55] text-[#5D5670]">
            A scope grid approved by Legal. Each area states whether the terms apply to it.
          </p>
        </Reveal>

        <RevealGroup className="mt-4 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {coverageAreas.map((area) => (
            <RevealItem key={area} className={`rounded-xl border ${line} bg-white px-[21px] py-[19px]`}>
              <h3 className="font-heading text-[16px] font-extrabold leading-[1.3] text-[#24163A]">{area}</h3>
              <p className="mt-1.5 text-[13.5px] leading-[1.5] text-[#4A4458]">
                [Legal-approved: applies / does not apply, and conditions]
              </p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
