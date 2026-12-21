import { Reveal } from "@/components/ui/Reveal";
import { altBg, line, Photo, sectionPad, wrap } from "./shared";

const items = [
  { term: "Exceptions", text: "Design direction: record, assign and resolve exceptions." },
  { term: "Access", text: "Design direction: access scoped by organization and event." },
  { term: "Decisions", text: "Design direction: record who decided, when and why." },
  { term: "Notifications", text: "Design direction: keep delivered and acknowledged separate." },
];

export function VerifiedDirection() {
  return (
    <section className={`${altBg} ${sectionPad}`}>
      <div className={`${wrap} grid items-center gap-7 lg:grid-cols-[585px_1fr]`}>
        <Reveal className="min-h-[309px]">
          <Photo
            src="/images/event-operations/direction-discus-spin-throw.webp"
            alt="A discus thrower in a red singlet winding up inside a throwing cage"
            sizes="(min-width: 1024px) 585px, 95vw"
            imgClassName="object-[50%_30%]"
            className={`h-full min-h-[309px] w-full rounded-[14px] border ${line} border-l-[4.8px] border-l-[#FDCF24]`}
          />
        </Reveal>

        <Reveal delay={0.1}>
          <h2 className="text-[clamp(1.6rem,2.6vw,1.75rem)] font-extrabold leading-[1.2] tracking-tight text-[#24163A]">
            What is verified, and what is direction.
          </h2>
          <p className="mt-3 text-[15.5px] leading-[1.65] text-[#4A4458]">
            This page describes design direction. No capability below is presented as generally available.
          </p>

          <div className={`mt-5 overflow-hidden rounded-[14px] border ${line} bg-white`}>
            <ul>
              {items.map((item, i) => (
                <li
                  key={item.term}
                  className={`grid gap-2 px-5 py-3.5 sm:grid-cols-[160px_1fr] sm:items-center sm:gap-3.5 ${
                    i > 0 ? "border-t border-[#ECE8E0]" : ""
                  }`}
                >
                  <span className="font-heading text-[14px] font-extrabold text-[#24163A]">{item.term}</span>
                  <span className="text-[13.5px] leading-[1.5] text-[#4A4458]">{item.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
