import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { cream, Lead, line, sectionPad, SectionTitle, wrap } from "./shared";

const types = [
  {
    title: "Live webinar",
    text: "A timed online learning or discussion session with a named human host and approved access method.",
    limit: "No provider platform assumption; no livestream or chat feature claim.",
  },
  {
    title: "In-person event",
    text: "A location-specific hosted gathering with verified public access and venue permission.",
    limit: "No ticket inventory, safety certification or travel guarantee.",
  },
  {
    title: "Hybrid event",
    text: "Verified local and remote access paths with a clear mode selection.",
    limit: "No promised simultaneous captioning or stream without a test.",
  },
  {
    title: "Invitation-only briefing",
    text: "An access-controlled participant list and event detail where policy permits.",
    limit: "No publicly indexed attendee names or join links.",
  },
  {
    title: "On-demand recording",
    text: "A rights-cleared, captioned and reviewed recording with a version and date.",
    limit: "No pretense of an existing media library or perpetual retention.",
  },
  {
    title: "External conference appearance",
    text: "Only confirmed public Zoiko Sports participation with organizer rights and attribution.",
    limit: "No invented sponsorship, appearance or endorsement.",
  },
  {
    title: "Product demonstration",
    text: "An educational session discussing released, approved surfaces only.",
    limit: "No unverified feature, pilot capacity or general-availability claim.",
  },
];

export function SessionTypes() {
  return (
    <section className={`border-y ${line} bg-white ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[760px]">
          <SectionTitle>Seven candidate session types, each independently gated.</SectionTitle>
          <Lead className="mt-3.5">
            A category&apos;s presence in this design is not a promise that it will launch — each type publishes only
            with its own separate evidence.
          </Lead>
        </Reveal>

        <RevealGroup className={`mt-8 overflow-hidden rounded-2xl border ${line} ${cream}`}>
          {types.map((t, i) => (
            <RevealItem
              key={t.title}
              className={`grid gap-2 px-6 py-[18px] transition-colors duration-300 hover:bg-white md:grid-cols-2 md:items-center md:gap-16 ${
                i > 0 ? "border-t border-[#ECE8E0]" : ""
              }`}
            >
              <div>
                <h3 className="font-heading text-[15px] font-bold text-[#24163A]">{t.title}</h3>
                <p className="mt-0.5 text-[13px] leading-[1.55] text-ink-muted">{t.text}</p>
              </div>
              <p className="text-[12.5px] italic leading-[1.55] text-[#9C96A8]">{t.limit}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
