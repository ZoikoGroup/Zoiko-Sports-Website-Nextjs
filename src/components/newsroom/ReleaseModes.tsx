import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { altBg, Lead, Photo, sectionPad, SectionTitle, wrap } from "./shared";

// NOTE: the heading says "Five release modes" but the design shows four cards (N0–N3) — built as shown.
const modes = [
  {
    title: "N0 Withheld (current)",
    text: "No live public route, header/footer entry, sitemap, schema or indexed cards.",
  },
  {
    title: "N1 Active",
    text: "Only signed, approved announcements with verified issuer and current rights.",
  },
  {
    title: "N2 Expanded",
    text: "Approved media/press assets published separately, with license and accessibility signoff.",
  },
  {
    title: "N3 Held / stale",
    text: "A factual dispute or evidence expiry freezes affected stories; cached content is purged or corrected.",
  },
];

export function ReleaseModes() {
  return (
    <section id="release-modes" className={`scroll-mt-24 ${altBg} ${sectionPad}`}>
      <div className={wrap}>
        <div className="grid gap-6 lg:grid-cols-[1fr_245px] lg:gap-1">
          <div>
            <Reveal className="max-w-[720px]">
              <SectionTitle>Five release modes govern every story.</SectionTitle>
              <Lead className="mt-3.5">
                One mode controls an article&apos;s card, detail page, search, schema and cache together — never a mix
                of states across surfaces. Design approval advances none of them.
              </Lead>
            </Reveal>

            <RevealGroup className="mt-8 grid gap-1 sm:grid-cols-2 lg:grid-cols-4">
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

          <Reveal delay={0.2} className="mx-auto w-full max-w-[245px] lg:max-w-none">
            <Photo
              src="/images/newsroom/modes-baseball-pitcher-vintage-windup.webp"
              alt="A baseball pitcher in a grey road uniform mid-windup in front of a packed stadium crowd"
              sizes="245px"
              imgClassName="object-[50%_20%]"
              className="aspect-[245/295] h-full w-full rounded-none border border-[#24163A]/70 border-t-[2.4px] border-t-[#24163A]"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
