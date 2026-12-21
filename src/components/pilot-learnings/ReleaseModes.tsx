import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { altBg, Lead, Photo, sectionPad, SectionTitle, wrap } from "./shared";

// NOTE: the heading says "Five release modes" but the design shows four cards (G0–G3) — built as shown.
const modes = [
  {
    title: "G0 Withheld (current)",
    text: "No menu/footer link, no indexed route, no fictional fixture evidence.",
  },
  {
    title: "G1 Curated",
    text: "Only actual source-linked observations with full C10 evidence and rights signoff.",
  },
  {
    title: "G2 Expanded",
    text: "More filters, topics and accessible figures, each gated by its own proof approval.",
  },
  {
    title: "G3 Held / stale",
    text: "Ineligible or expired learning immediately absent from all public distribution.",
  },
];

export function ReleaseModes() {
  return (
    <section className={`${altBg} ${sectionPad}`}>
      <div className={wrap}>
        <div className="grid gap-6 lg:grid-cols-[1fr_245px] lg:gap-1">
          <div>
            <Reveal className="max-w-[760px]">
              <SectionTitle>Five release modes govern every learning.</SectionTitle>
              <Lead className="mt-3.5">
                One mode controls a learning&apos;s index card, detail page, search, schema and cache together — never a
                mix of states across surfaces.
              </Lead>
            </Reveal>

            <RevealGroup className="mt-8 grid gap-1 sm:grid-cols-2 lg:grid-cols-4">
              {modes.map((m) => (
                <RevealItem
                  key={m.title}
                  className="flex h-full flex-col border border-[#24163A]/70 border-t-[2.4px] border-t-[#24163A] bg-transparent px-5 py-6 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_18px_40px_-24px_rgba(29,20,51,0.35)]"
                >
                  <h3 className="font-heading text-[14.5px] font-bold text-[#24163A]">{m.title}</h3>
                  <p className="mt-2 text-[13px] leading-[1.55] text-ink-muted">{m.text}</p>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>

          <Reveal delay={0.2} className="mx-auto w-full max-w-[245px] lg:max-w-none">
            <Photo
              src="/images/pilot-learnings/release-basketball-jump-shot-arena.webp"
              alt="A basketball player in a gold number 24 jersey rising for a jump shot in a packed arena"
              sizes="245px"
              imgClassName="object-center"
              className="aspect-[245/275] h-full w-full rounded-none border border-[#24163A]/70 border-t-[2.4px] border-t-[#24163A]"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
