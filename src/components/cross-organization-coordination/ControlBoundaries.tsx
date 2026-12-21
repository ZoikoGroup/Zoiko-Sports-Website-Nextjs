import Link from "next/link";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { sectionPad, wrap } from "./shared";

const boundaries = [
  {
    num: "01",
    title: "Organization-scoped policy",
    text: "Access is scoped by organization, event, role and record.",
  },
  {
    num: "02",
    title: "Record provenance",
    text: "Each decision keeps its actor, reason and source reference.",
  },
  {
    num: "03",
    title: "Access revocation",
    text: "When an organization stops participating, its access is revoked under the agreed policy.",
  },
  {
    num: "04",
    title: "Data-rights qualification",
    text: "Data rights depend on the agreement. Nothing is promised beyond what is written and verified.",
  },
];

const trustLinks = [
  { label: "Trust overview", href: "/trust" },
  { label: "Privacy", href: "/trust/privacy" },
  { label: "Data governance", href: "/trust/data-governance" },
];

export function ControlBoundaries() {
  return (
    <section className={`bg-[#24163A] text-[#F6F5F0] ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[780px]">
          <h2 className="text-[clamp(1.8rem,3.3vw,2.375rem)] font-extrabold leading-[1.15] tracking-tight text-[#F6F5F0]">
            Control boundaries.
          </h2>
          <p className="mt-3.5 text-[16px] leading-[1.65] text-[#F6F5F0]/88">
            An explicit organization boundary, data rights subject to agreement, and a human decision at the center.
            Nothing here is a compliance claim.
          </p>
        </Reveal>

        <RevealGroup className="mt-8 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {boundaries.map((b) => (
            <RevealItem
              key={b.num}
              className="rounded-[14px] border border-white/18 bg-white/[0.07] p-[23px]"
            >
              <p className="text-[12px] font-extrabold uppercase tracking-[0.083em] text-[#FDCF24]">{b.num}</p>
              <h3 className="mt-2 font-heading text-[18px] font-extrabold leading-[1.3] text-[#F6F5F0]">{b.title}</h3>
              <p className="mt-2 text-[14px] leading-[1.55] text-[#F6F5F0]/86">{b.text}</p>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal delay={0.1} className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
          {trustLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-heading text-[14.5px] font-bold text-[#FDCF24] underline underline-offset-4 transition-colors duration-200 hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
