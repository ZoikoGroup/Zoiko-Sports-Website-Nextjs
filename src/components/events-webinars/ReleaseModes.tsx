import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { altBg, Lead, Photo, sectionPad, SectionTitle, wrap } from "./shared";

// NOTE: the heading says "Five release modes" but the design shows four cards (EV0–EV3) — built as shown.
const modes = [
  {
    title: "EV0 Withheld (current)",
    text: "No public route, header link, footer link or empty branded hub while no active program exists.",
  },
  {
    title: "EV1 Verified index",
    text: "Serve a truthful listing once at least one genuine approved upcoming or maintained on-demand item exists.",
  },
  {
    title: "EV2 Verified enrollment",
    text: "Enable registration only after registration, privacy and delivery evidence pass end-to-end tests.",
  },
  {
    title: "EV3 Hold / stale",
    text: "Disable registration and show a truthful status the moment evidence or rights go stale.",
  },
];

export function ReleaseModes() {
  return (
    <section id="release-model" className={`scroll-mt-24 ${altBg} ${sectionPad}`}>
      <div className={wrap}>
        <div className="grid gap-6 lg:grid-cols-[1fr_245px] lg:gap-1">
          <div>
            <Reveal className="max-w-[720px]">
              <SectionTitle>Five release modes govern the whole page.</SectionTitle>
              <Lead className="mt-3.5">
                One mode controls route, navigation, footer, search and sitemap together for the index — and
                independently for every individual event.
              </Lead>
            </Reveal>

            <RevealGroup className="mt-8 grid gap-1 sm:grid-cols-2 lg:grid-cols-4">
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

          <Reveal delay={0.2} className="mx-auto w-full max-w-[245px] lg:max-w-none">
            <Photo
              src="/images/events-webinars/release-javelin-thrower-vintage-track.webp"
              alt="A javelin thrower in a pink top and white shorts drawing the javelin back on an outdoor track"
              sizes="245px"
              imgClassName="object-center"
              className="aspect-[245/295] h-full w-full rounded-none border-t-[2.4px] border-t-[#24163A]"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
