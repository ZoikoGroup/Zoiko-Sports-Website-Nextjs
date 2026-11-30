import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { altBg, cream, divider, Lead, line, sectionPad, SectionTitle, wrap } from "./shared";

const roles = [
  {
    title: "League / competition director",
    text: "Can schedule changes be shared without transferring sporting decision authority?",
    note: "Not evidence that an API can approve a start-time change.",
  },
  {
    title: "Venue operations director",
    text: "Can venue-owned checks be overwritten by league-issued API calls?",
    note: "Field ownership is never granted to another organization by default.",
  },
  {
    title: "Club event lead",
    text: "Would clubs receive only their own relevant event details?",
    note: "Not a claim of unrestricted cross-club visibility.",
  },
  {
    title: "Integration architect",
    text: "Which transport, authentication, schema and recovery requirements need scoping?",
    note: "An assessment checklist, not a confirmed protocol or live availability.",
  },
  {
    title: "Security engineer",
    text: "How are credentials, callback URLs, secrets and tenancy protected?",
    note: "No key collection or credential issuance happens on this page.",
  },
  {
    title: "Privacy / legal approver",
    text: "Which personal data, cross-org sharing, retention and erasure duties arise?",
    note: "Not a substitute for a written legal or processing review.",
  },
  {
    title: "Commercial / pilot owner",
    text: "Does a proposed interface fit pilot budget, timing and support?",
    note: "No stated SLA, price or guaranteed acceptance follows from this page.",
  },
  {
    title: "Accessibility / support owner",
    text: "How do errors, statuses and complex event flows remain accessible?",
    note: "Not a claim that every future admin surface is already built.",
  },
];

export function WhoItsFor() {
  return (
    <section className={`${altBg} ${divider} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[770px]">
          <SectionTitle>Who this assessment is for.</SectionTitle>
          <Lead className="mt-4">
            Eight jobs recur when organizations consider a programmatic connection. None implies self-service signup
            or confirmed eligibility.
          </Lead>
        </Reveal>

        <RevealGroup className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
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
      </div>
    </section>
  );
}
