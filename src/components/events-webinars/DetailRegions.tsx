import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { cream, Lead, line, sectionPad, SectionTitle, wrap } from "./shared";

const regions = [
  {
    title: "Identity & timing",
    text: "Title, verified event status, start/end time, IANA zone and access mode in the first viewport.",
  },
  {
    title: "Agenda & intended outcomes",
    text: "Published planned agenda with revision history and explicit non-certification language.",
  },
  {
    title: "Speakers & hosts",
    text: "Name, approved role or affiliation, rights-cleared short biography, per-profile gating.",
  },
  {
    title: "Eligibility & access",
    text: "Public, invite-only or client-only restriction accurately represented before any CTA.",
  },
  {
    title: "Registration / RSVP",
    text: "One verified action, only once an operational, tested registration provider exists.",
  },
  {
    title: "Privacy & consent",
    text: "Who receives data, event purpose, recording notice and a live link to the approved privacy notice.",
  },
  {
    title: "Accessible participation",
    text: "Verified captions, interpreter and venue accessibility, with an actual staffed request route.",
  },
  {
    title: "Time-zone display",
    text: "Stored UTC instant and IANA zone, tested across daylight-saving transitions, shown unambiguously.",
  },
  {
    title: "Join / directions",
    text: "Issued only when approved; no secret join link or unrestricted conferencing URL in public HTML.",
  },
  {
    title: "Confirmation & reminders",
    text: "Separate submitted, accepted, waitlisted, declined, expired and canceled states.",
  },
];

export function DetailRegions() {
  return (
    <section className={`border-y ${line} bg-white ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[760px]">
          <SectionTitle>Ten regions define every future event detail page.</SectionTitle>
          <Lead className="mt-3.5">
            Read in this order on desktop, tablet and mobile alike — date, time zone and status stay visible together,
            and no region renders ahead of its own evidence.
          </Lead>
        </Reveal>

        <RevealGroup className={`mt-8 overflow-hidden rounded-2xl border ${line} ${cream}`}>
          {regions.map((r, i) => (
            <RevealItem
              key={r.title}
              className={`group flex gap-4 px-6 py-[18px] transition-colors duration-300 hover:bg-white ${
                i > 0 ? "border-t border-[#ECE8E0]" : ""
              }`}
            >
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#24163A] text-[12px] font-bold text-[#FDCF24] transition-transform duration-300 group-hover:scale-110">
                {i + 1}
              </span>
              <div>
                <h3 className="font-heading text-[14.5px] font-bold text-[#24163A]">{r.title}</h3>
                <p className="mt-0.5 text-[13.5px] leading-[1.5] text-ink-muted">{r.text}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal className="mt-8">
          <p className="text-[12.5px] leading-[1.6] text-[#9C96A8]">
            Registration, acceptance and attendance are always separate statuses — a sent reminder is never shown as a
            read acknowledgment.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
