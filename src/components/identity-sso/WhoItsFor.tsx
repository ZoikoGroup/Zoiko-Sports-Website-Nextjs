import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { altBg, cream, divider, Lead, line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

const roles = [
  {
    title: "Enterprise identity administrator",
    text: "Could we use an existing identity service while keeping organization and event access controlled?",
    note: "Not a claim that any provider or federation option is currently certified.",
  },
  {
    title: "League / competition sponsor",
    text: "Will an external user’s login give access to another participating organization’s private records?",
    note: "Authentication is never read as all-event authorization.",
  },
  {
    title: "Commercial / implementation lead",
    text: "How do we scope identity requirements without collecting secrets or making commitments?",
    note: "Not a self-service signup, automatic entitlement or fixed SLA.",
  },
  {
    title: "Venue operations lead",
    text: "Can staff still be promptly removed after role changes, while event responsibilities stay assigned?",
    note: "Federation never automatically grants or withdraws venue safety authority.",
  },
];

export function WhoItsFor() {
  return (
    <section className={`${altBg} ${divider} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[760px]">
          <SectionTitle>Who this assessment is for.</SectionTitle>
          {/* The design says "Five jobs" but only shows four cards — copy kept as designed, flagged for review. */}
          <Lead className="mt-4">
            Five jobs recur when organizations consider identity federation. None implies a self-service signup or
            confirmed eligibility.
          </Lead>
        </Reveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_608px]">
          <RevealGroup className="grid gap-6 sm:grid-cols-2">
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

          <Reveal delay={0.1}>
            <Photo
              src="/images/sso/audience-field-hockey.webp"
              alt="A field hockey player in a green and gold kit winding up to strike the ball"
              sizes="(min-width: 1024px) 608px, 92vw"
              className={`aspect-[608/496] w-full border ${line} lg:aspect-auto lg:h-full`}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
