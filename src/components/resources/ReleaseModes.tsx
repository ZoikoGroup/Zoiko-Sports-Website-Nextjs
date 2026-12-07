import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { altBg, cream, Lead, sectionPad, SectionTitle, wrap } from "./shared";

const modes = [
  {
    title: "R0 Withheld (current)",
    text: "No public route, header link, footer link or empty branded hub.",
  },
  {
    title: "R1 Curated",
    text: "Honest hub with approved resources and only valid category links; local search optional.",
  },
  {
    title: "R2 Expanded",
    text: "Richer types, facets, feature slot and local index where content volume is proven.",
  },
  {
    title: "R3 Degraded",
    text: "Index or filter failure falls back to curated static links — never a false zero-result claim.",
  },
  {
    title: "R4 Withdrawn",
    text: "Invalidated claims or files lose public access immediately; atomic cache and index purge.",
  },
];

export function ReleaseModes() {
  return (
    <section className={`${altBg} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[760px]">
          <SectionTitle>Five release modes govern the whole page.</SectionTitle>
          <Lead className="mt-3.5">
            One mode controls route, navigation, footer, search and sitemap together — never a mix of states across
            surfaces.
          </Lead>
        </Reveal>

        <RevealGroup className="mt-8 grid gap-1 sm:grid-cols-2 lg:grid-cols-5">
          {modes.map((m) => (
            <RevealItem
              key={m.title}
              className={`flex h-full flex-col border border-[#24163A]/70 border-t-[2.4px] border-t-[#24163A] ${cream} px-5 py-6 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_18px_40px_-24px_rgba(29,20,51,0.35)]`}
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
