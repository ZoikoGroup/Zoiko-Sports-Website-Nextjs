import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { altBg, Label, Lead, line, sectionPad, SectionTitle, wrap } from "./shared";

const steps = [
  {
    title: "Requested",
    text: "An operating change or schedule update is requested, with the requesting person and time recorded.",
  },
  {
    title: "Reviewed",
    text: "An authorized reviewer evaluates the request within organizational scope — the system records, it never approves.",
  },
  {
    title: "Approved or held",
    text: "A human decision is logged as approved, rejected or held; no system default substitutes for this step.",
  },
  {
    title: "Notified",
    text: "Affected organizations receive a notification; sent and delivered are tracked as distinct technical states.",
  },
  {
    title: "Acknowledged",
    text: "A recipient’s acknowledgment requires separate human evidence — delivery alone is never read as acknowledgment.",
  },
];

const vocabulary = [
  {
    term: "Available",
    text: "Shown only for a specific, currently observed and verified condition.",
    notClaimed: "a permanent or guaranteed condition.",
  },
  {
    term: "Degraded",
    text: "An approved check reports reduced, not absent, capability.",
    notClaimed: "a full outage or an automatic recovery timeline.",
  },
  {
    term: "Unavailable",
    text: "A verified condition is confirmed absent or non-functioning.",
    notClaimed: "an estimate of when service returns.",
  },
  {
    term: "Unknown",
    text: "The default when no current, verified observation exists.",
    notClaimed: "a healthy or operational reading.",
  },
  {
    term: "Stale",
    text: "A past observation has exceeded its reviewed freshness window.",
    notClaimed: "a still-current status.",
  },
];

export function RequestToAcknowledgment() {
  return (
    <section className={`${altBg} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[780px]">
          <SectionTitle>Request → approval → notification → acknowledgment.</SectionTitle>
          <Lead className="mt-3.5">
            A human decision and a message&apos;s technical delivery are tracked as separate facts. A sent or delivered
            notice is never read as a recorded human acknowledgment.
          </Lead>
        </Reveal>

        <RevealGroup className={`mt-8 overflow-hidden rounded-2xl border ${line} bg-[#F6F5F0]`}>
          {steps.map((s, i) => (
            <RevealItem
              key={s.title}
              className={`group flex gap-4 px-6 py-[18px] transition-colors duration-300 hover:bg-white ${
                i > 0 ? "border-t border-[#ECE8E0]" : ""
              }`}
            >
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#24163A] text-[12px] font-bold text-[#FDCF24] transition-transform duration-300 group-hover:scale-110">
                {i + 1}
              </span>
              <div>
                <h3 className="font-heading text-[14.5px] font-bold text-[#24163A]">{s.title}</h3>
                <p className="mt-0.5 text-[13.5px] leading-[1.5] text-ink-muted">{s.text}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal className="mt-8">
          <Label>Interruption and state vocabulary — illustrative, not a live reading</Label>
        </Reveal>

        <RevealGroup className="mt-3 grid gap-1 sm:grid-cols-2 lg:grid-cols-5">
          {vocabulary.map((v) => (
            <RevealItem
              key={v.term}
              className="flex h-full flex-col border border-[#FDCF24]/70 border-t-[2.4px] border-t-[#FDCF24] bg-white px-5 py-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-24px_rgba(29,20,51,0.35)]"
            >
              <h4 className="font-heading text-[14.5px] font-extrabold text-[#24163A]">{v.term}</h4>
              <p className="mt-2 flex-1 text-[12.5px] leading-[1.5] text-ink-muted">{v.text}</p>
              <p className={`mt-3 border-t ${line} pt-2 text-[11.5px] italic leading-[1.5] text-[#9C96A8]`}>
                Not claimed: {v.notClaimed}
              </p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
