import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { altBg, Lead, line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

const paths = [
  {
    title: "See the human authority boundary",
    text: "Review why authorized people, not software, retain sporting, venue and safety decisions.",
    note: "A diagram is not proof of a shipped feature.",
  },
  {
    title: "Understand assistance vs. automation",
    text: "See how recommendations, rules-based automation and consequential decisions would be distinguished.",
    note: "No current capability is confirmed by this page.",
  },
  {
    title: "Check exclusions & limitations",
    text: "See which safety-, medical- and officiating-related decisions stay permanently out of scope.",
    note: "Exclusions apply regardless of release stage.",
  },
];

export function ExplorePaths() {
  return (
    <section className={`${altBg} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[780px]">
          <SectionTitle>Four ways to explore this preview.</SectionTitle>
          <Lead className="mt-4">
            Most technology-governance questions fall into one of these tasks. Each links to the deepest currently
            evidenced detail — never past it.
          </Lead>
        </Reveal>

        <RevealGroup className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {paths.map((p) => (
            <RevealItem
              key={p.title}
              className={`flex h-full flex-col rounded-xl border ${line} bg-white px-6 py-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-24px_rgba(29,20,51,0.35)]`}
            >
              <h3 className="font-heading text-[16px] font-semibold text-ink">{p.title}</h3>
              <p className="mt-2.5 flex-1 text-[14px] leading-[1.6] text-ink-muted">{p.text}</p>
              <p className={`mt-5 border-t ${line} pt-4 text-[11.5px] italic leading-[1.55] text-ink/40`}>{p.note}</p>
            </RevealItem>
          ))}

          <RevealItem className="min-h-[240px]">
            <Photo
              src="/images/responsible-technology/explore-volleyball-dig.webp"
              alt="A volleyball player in a red and black kit crouching low to dig the ball on an indoor court"
              sizes="(min-width: 1024px) 292px, (min-width: 640px) 45vw, 95vw"
              className="h-full min-h-[240px] w-full"
            />
          </RevealItem>
        </RevealGroup>
      </div>
    </section>
  );
}
