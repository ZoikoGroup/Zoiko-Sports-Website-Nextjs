import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { altBg, Lead, line, Photo, sectionPad, SectionTitle, StatusPill, wrap } from "./shared";

const routes = [
  {
    title: "Candidate privacy notice",
    text: "A recruitment-specific privacy notice — controller, retention and rights — appears once Legal and Privacy approve it. It is never replaced by the commercial pilot’s privacy text.",
  },
  {
    title: "Accessibility accommodations",
    text: "An accessible alternate application route appears once People Operations confirms a monitored, tested channel. No email or phone is invented in the meantime.",
  },
];

export function CandidateSafety() {
  return (
    <section className={`border-b ${line} ${altBg} ${sectionPad}`}>
      <div className={`${wrap} grid gap-8 lg:grid-cols-[1fr_406px] lg:gap-2.5`}>
        <div>
          <Reveal className="max-w-[720px]">
            <SectionTitle className="!text-[clamp(1.5rem,2.4vw,1.75rem)]">
              Candidate privacy, accessibility and safety.
            </SectionTitle>
            <Lead className="mt-2.5 !text-[15px]">
              Each route below appears for real only once its named owner confirms it is monitored — until then this
              page says so plainly rather than inventing an inbox or a response time.
            </Lead>
          </Reveal>

          <RevealGroup className="mt-8 grid gap-2.5 sm:grid-cols-2">
            {routes.map((r) => (
              <RevealItem
                key={r.title}
                className="h-full rounded-[14px] border border-dashed border-[#CFCAB8] px-6 py-6 transition-colors duration-300 hover:border-[#24163A]/40"
              >
                <StatusPill>Not yet available</StatusPill>
                <h3 className="mt-3 font-heading text-[15px] font-bold text-[#24163A]">{r.title}</h3>
                <p className="mt-2.5 text-[13px] leading-[1.65] text-ink-muted">{r.text}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>

        <Reveal delay={0.2} className="mx-auto w-full max-w-[406px] lg:max-w-none">
          <Photo
            src="/images/careers/privacy-basketball-guard-dribble-past-defender.webp"
            alt="A basketball guard in a white kit driving low past a defender in light blue who reaches across him"
            sizes="(min-width: 1024px) 406px, 95vw"
            className="aspect-[406/317] h-full w-full rounded-[10px] border border-dashed border-[#CFCAB8]"
          />
        </Reveal>
      </div>
    </section>
  );
}
