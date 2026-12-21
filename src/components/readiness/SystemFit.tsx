import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { Lead, line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

const links = [
  { label: "Existing systems assessment", href: "/integrations" },
  { label: "Data governance", href: "/trust/data-governance" },
];

export function SystemFit() {
  return (
    <section className={sectionPad}>
      <div className={`${wrap} grid items-center gap-10 lg:grid-cols-2 lg:gap-10`}>
        <Reveal>
          <SectionTitle>System fit, data and connectivity.</SectionTitle>
          <Lead className="mt-5 max-w-[580px]">
            System fit, data ownership and interruption modes are assessed for each pilot. No connector, offline
            capability or data-handling claim is made on this page.
          </Lead>
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
            {links.map((l) => (
              <Link
                key={l.label}
                href={l.href}
                className="font-heading text-[14px] font-bold text-[#4B3C78] underline underline-offset-4 transition-colors duration-300 hover:text-brand-blue"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <Photo
            src="/images/readiness/system-baseball-fielder-glove-catch.webp"
            alt="A baseball outfielder in a white jersey reaching out to catch a ball in his glove"
            sizes="(min-width: 1024px) 620px, 90vw"
            className={`aspect-[619/224] w-full border ${line}`}
          />
        </Reveal>
      </div>
    </section>
  );
}
