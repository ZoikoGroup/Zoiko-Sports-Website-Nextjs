import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { altBg, Lead, sectionPad, SectionTitle, wrap } from "./shared";

const modes = [
  {
    title: "G0 Withheld (current)",
    text: "No public route, header link, footer link or featured tile while no durable editorial owner or reviewed inventory exists.",
  },
  {
    title: "G1 Curated",
    text: "Serve a truthful current index and canonical article pages for approved, source-backed content only.",
  },
  {
    title: "G2 Expanded",
    text: "Add individually reviewed content types, filters and datasets as release volume genuinely grows.",
  },
  {
    title: "G3 Held",
    text: "Suppress an affected finding the moment its evidence or rights go stale; fall back to a safe parent.",
  },
  {
    title: "G4 Withdrawn",
    text: "410 or approved redirect, with atomic cache, index, feature, feed and schema purge the same day.",
  },
];

export function ReleaseModes() {
  return (
    <section id="publication-gate" className={`scroll-mt-24 ${altBg} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[720px]">
          <SectionTitle>Five release modes govern the whole page.</SectionTitle>
          <Lead className="mt-3.5">
            One mode controls route, navigation, footer, search and sitemap together for the index — and independently
            for every individual article.
          </Lead>
        </Reveal>

        <RevealGroup className="mt-8 grid gap-1 sm:grid-cols-2 lg:grid-cols-5">
          {modes.map((m) => (
            <RevealItem
              key={m.title}
              className="flex h-full flex-col border border-[#24163A]/70 border-t-[2.4px] border-t-[#24163A] bg-white px-5 py-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-24px_rgba(29,20,51,0.35)]"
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
