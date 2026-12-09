import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { altBg, Lead, sectionPad, SectionTitle, wrap } from "./shared";

const modes = [
  {
    title: "RN0 Withheld (current)",
    text: "No live public route, header/footer entry, sitemap, schema or indexed cards.",
  },
  {
    title: "RN1 Limited",
    text: "Only signed public changes with accurate availability and functioning canonical routes.",
  },
  {
    title: "RN2 Expanded",
    text: "Verified historical depth, categories, filter/search and related guides.",
  },
  {
    title: "RN3 Held / stale",
    text: "A factual dispute or evidence expiry blocks new claims; cached content is purged or corrected.",
  },
  {
    title: "RN4 Withdrawn",
    text: "An erroneous or restricted note is fully removed from public channels and caches.",
  },
];

export function ReleaseModes() {
  return (
    <section className={`${altBg} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[760px]">
          <SectionTitle>Five release modes govern every note.</SectionTitle>
          <Lead className="mt-3.5">
            One mode controls a note&apos;s card, detail page, search, schema and cache together — never a mix of states
            across surfaces. Design approval advances none of them.
          </Lead>
        </Reveal>

        <RevealGroup className="mt-8 grid gap-1 sm:grid-cols-2 lg:grid-cols-5">
          {modes.map((m) => (
            <RevealItem
              key={m.title}
              className="flex h-full flex-col border border-[#24163A]/70 border-t-[2.4px] border-t-[#24163A] bg-[#F6F5F0] px-5 py-6 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_18px_40px_-24px_rgba(29,20,51,0.35)]"
            >
              <h3 className="font-heading text-[14.5px] font-bold text-[#24163A]">{m.title}</h3>
              <p className="mt-2 text-[13px] leading-[1.55] text-ink-muted">{m.text}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
