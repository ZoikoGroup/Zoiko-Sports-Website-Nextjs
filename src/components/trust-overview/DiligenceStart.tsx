import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { altBg, divider, Lead, line, Photo, sectionPad, SectionTitle, StatusPill, wrap } from "./shared";

const paths = [
  {
    title: "Data & privacy",
    status: "Published",
    text: "How personal and organizational data is meant to be governed, and where the binding policy lives.",
    note: "Links to approved privacy information; does not replace the Privacy Policy.",
  },
  {
    title: "Security & access",
    status: "Reserved",
    text: "The scoping principle behind who can see and act on what, and the path for a deeper review.",
    note: "Withheld until Security evidence is independently signed off.",
  },
  {
    title: "Reliability & continuity",
    status: "Reserved",
    text: "How service reliability and incident handling would be reported once operational monitoring exists.",
    note: "No uptime figure or recovery commitment exists to publish yet.",
  },
];

export function DiligenceStart() {
  return (
    <section className={`${altBg} ${divider} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[760px]">
          <SectionTitle>Four ways to start a diligence review.</SectionTitle>
          <Lead className="mt-4">
            Most buyer questions fall into one of these tasks. Each links to the deepest currently approved detail —
            never past it.
          </Lead>
        </Reveal>

        <RevealGroup className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {paths.map((p) => (
            <RevealItem
              key={p.title}
              className={`flex h-full flex-col rounded-xl border ${line} bg-white px-5 py-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-24px_rgba(29,20,51,0.35)]`}
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-heading text-[15px] font-semibold leading-snug text-ink">{p.title}</h3>
                <StatusPill>{p.status}</StatusPill>
              </div>
              <p className="mt-3 flex-1 text-[13px] leading-[1.6] text-ink-muted">{p.text}</p>
              <p className="mt-5 text-[11.5px] italic leading-[1.55] text-ink/40">{p.note}</p>
            </RevealItem>
          ))}
          <RevealItem className="min-h-[220px]">
            <Photo
              src="/images/trust-overview/diligence-basketball-drive.webp"
              alt="A basketball player driving to the basket with the ball in an arena"
              sizes="(min-width: 1024px) 300px, (min-width: 640px) 45vw, 95vw"
              className="h-full min-h-[220px] w-full"
            />
          </RevealItem>
        </RevealGroup>
      </div>
    </section>
  );
}
