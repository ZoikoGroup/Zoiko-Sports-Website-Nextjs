import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { wrap } from "./shared";

const principles = [
  {
    title: "Announcement ≠ availability",
    text: "A corporate update or office location never by itself establishes geographic or market availability.",
  },
  {
    title: "News, not a changelog",
    text: "Product release detail belongs to Release Notes; Newsroom links to it rather than duplicating it.",
  },
  {
    title: "Quotes require consent",
    text: "No executive, partner or employee quote appears without current, recorded approval.",
  },
  {
    title: "Withdrawal is atomic",
    text: "A retracted story loses its card, detail page, search entry, schema and cache the same day.",
  },
];

export function HistoryPrinciples() {
  return (
    <section className="bg-[#24163A] text-[#F6F5F0]">
      <div className={`${wrap} py-16 lg:py-[88px]`}>
        <Reveal className="max-w-[780px]">
          <h2 className="text-[clamp(1.8rem,3.2vw,2.25rem)] font-extrabold leading-[1.2] tracking-tight text-[#F6F5F0]">
            An announcement records history — it never substitutes for a press office.
          </h2>
          <p className="mt-3.5 text-[16px] leading-[1.65] text-[#F6F5F0]/78">
            A published story can describe what the company said and when. It never grants media rights, confirms
            availability or replaces a monitored press contact.
          </p>
        </Reveal>

        <RevealGroup className="mt-9 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {principles.map((p) => (
            <RevealItem key={p.title} className="border-t border-white/18 pt-[18px]">
              <h3 className="font-heading text-[15px] font-bold text-[#F6F5F0]">{p.title}</h3>
              <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#F6F5F0]/68">{p.text}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
