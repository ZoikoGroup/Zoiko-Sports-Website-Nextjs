import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { Lead, line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

// NOTE: the heading says "Five publication modes" but the design shows four cards (CS0–CS3) — built as shown.
const modes = [
  {
    title: "CS0 Withheld (current)",
    text: "No /support link, page, indexed result or support form anywhere.",
  },
  {
    title: "CS1 Bounded contracted support",
    text: "Only verified contracted/authenticated audience and eligible channels, hours and scope.",
  },
  {
    title: "CS2 Verified extended service",
    text: "Expanded flows like case tracking or uploads, each separately evidenced.",
  },
  {
    title: "CS3 Degraded / held",
    text: "Clearly explain channel limitation; no fabricated status or recovery time.",
  },
];

export function PublicationModes() {
  return (
    <section id="publication-modes" className={`scroll-mt-24 border-b ${line} bg-white ${sectionPad}`}>
      <div className={wrap}>
        <div className="grid gap-6 lg:grid-cols-[1fr_245px] lg:gap-1">
          <div>
            <Reveal className="max-w-[720px]">
              <SectionTitle>Five publication modes govern this destination.</SectionTitle>
              <Lead className="mt-3.5">
                One mode controls route, nav, footer, sitemap, search and structured data together — never a mix of
                states across surfaces. Design approval advances none of them.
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
              src="/images/contact-support/modes-baseball-pitcher-delivery.webp"
              alt="A baseball pitcher in a grey road uniform following through on a pitch, the ball in flight"
              sizes="245px"
              imgClassName="object-[50%_20%]"
              className="aspect-[245/361] h-full w-full rounded-none border border-[#24163A]/70 border-t-[2.4px] border-t-[#24163A]"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
