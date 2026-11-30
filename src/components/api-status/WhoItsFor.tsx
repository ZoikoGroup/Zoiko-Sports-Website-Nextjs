import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { altBg, cream, divider, Lead, line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

const roles = [
  {
    title: "Prospective enterprise buyer",
    text: "Whether released interfaces are publicly available before committing to a pilot.",
    note: "Not evidence that a live, monitored API exists today.",
  },
  {
    title: "Authorized integration implementer",
    text: "Verified component state and an actionable recovery reference, once released.",
    note: "No current component list, uptime history or incident feed.",
  },
  {
    title: "League or venue operations lead",
    text: "Whether an integration incident could affect a planned event workflow.",
    note: "Status is advisory only; organizers and venues keep manual continuity authority.",
  },
  {
    title: "SRE / on-call owner (proposed)",
    text: "A conservative rollup, named ownership and a safe incident-publication path.",
    note: "Not a claim that monitoring or on-call coverage exists yet.",
  },
  {
    title: "Incident communications approver (proposed)",
    text: "A dual-control publication gate with legal and support review.",
    note: "No automatic publish and no implied customer-facing commitment.",
  },
  {
    title: "Security / privacy reviewer",
    text: "Exposure, telemetry provenance and public-safe component naming.",
    note: "No secrets, customer identities or internal hosts are disclosed.",
  },
];

export function WhoItsFor() {
  return (
    <section className={`${altBg} ${divider} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[760px]">
          <SectionTitle>Who this specification is for.</SectionTitle>
          <Lead className="mt-4">
            Six jobs recur when a status destination is discussed. None implies a live monitoring feed or confirmed
            uptime.
          </Lead>
        </Reveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_292px]">
          <RevealGroup className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {roles.map((r) => (
              <RevealItem
                key={r.title}
                className={`flex h-full flex-col rounded-2xl border ${line} ${cream} px-6 py-7 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_18px_40px_-24px_rgba(29,20,51,0.35)]`}
              >
                <h3 className="font-heading text-[16.5px] font-semibold leading-[1.35] text-ink">{r.title}</h3>
                <p className="mt-3 flex-1 text-[14px] leading-[1.6] text-ink-muted">{r.text}</p>
                <p className={`mt-4 border-t ${line} pt-4 text-[12px] italic leading-[1.55] text-ink/45`}>{r.note}</p>
              </RevealItem>
            ))}
          </RevealGroup>

          <Reveal delay={0.1} className="mx-auto w-full max-w-[292px] lg:mx-0">
            <Photo
              src="/images/api-status/audience-f1-celebration.webp"
              alt="A racing driver standing on his car with a fist raised after a win"
              sizes="292px"
              className={`aspect-[292/473] w-full border ${line} lg:aspect-auto lg:h-full`}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
