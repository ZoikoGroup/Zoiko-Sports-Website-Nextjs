import { Reveal } from "@/components/ui/Reveal";
import { cream, Label, Lead, line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

const columns = [
  {
    title: "Schedule",
    items: [
      { name: "Kick-off window", status: "Sample time, subject to change", owner: "Competition organizer" },
      { name: "Venue slot", status: "Doors, warm-up and turnaround", owner: "Venue team" },
    ],
  },
  {
    title: "Readiness",
    items: [
      { name: "Pitch and facilities check", status: "Assigned, due before the event", owner: "Venue team" },
      { name: "Team arrival details", status: "Awaiting confirmation", owner: "Home club" },
    ],
  },
  {
    title: "Exceptions",
    items: [{ name: "Late schedule change", status: "Raised, awaiting acknowledgment", owner: "Competition organizer" }],
  },
];

export function EventIllustration() {
  return (
    <section className={sectionPad}>
      <div className={wrap}>
        <Reveal className="max-w-[640px]">
          <Label>Event 001 — Illustrative only</Label>
          <SectionTitle className="mt-4">One event, distinct organization responsibilities.</SectionTitle>
          <Lead className="mt-5">Illustrative workflow — not a live production system.</Lead>
        </Reveal>

        <Reveal delay={0.1} className={`mt-9 rounded-[16px] border ${line} ${cream} p-5 sm:p-6`}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="font-heading text-[15px] font-bold text-[#24163A]">Fixture block · Saturday, Venue A</p>
            <span className="inline-flex items-center rounded-full bg-[#FDCF24] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.06em] text-[#24163A]">
              Illustrative example — sample labels only
            </span>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {columns.map((c) => (
              <div
                key={c.title}
                className={`overflow-hidden rounded-[12px] border ${line} bg-white transition-shadow duration-300 hover:shadow-[0_14px_30px_-20px_rgba(36,22,58,0.35)]`}
              >
                <p className="bg-[#24163A] px-5 py-3.5 text-[13px] font-bold uppercase tracking-[0.08em] text-[#FDCF24]">
                  {c.title}
                </p>
                <ul>
                  {c.items.map((it, i) => (
                    <li key={it.name} className={`px-5 py-4 ${i > 0 ? `border-t ${line}` : ""}`}>
                      <p className="font-heading text-[14px] font-bold text-[#24163A]">{it.name}</p>
                      <p className="mt-1 text-[13px] text-[#4A4458]">{it.status}</p>
                      <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.06em] text-[#24163A]/80">
                        {it.owner}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <Photo
              src="/images/platform-overview/event-basketball-player-dribble-navy-kit.webp"
              alt="A basketball player in a navy and white number 13 kit dribbling up court during a game"
              sizes="(min-width: 1024px) 286px, (min-width: 640px) 45vw, 90vw"
              className="aspect-[286/219] w-full rounded-[12px] lg:aspect-auto lg:h-full"
            />
          </div>

          <p className="mt-5 text-[13px] leading-[1.65] text-[#4A4458]">
            Text alternative: a sample fixture block lists a kick-off time and a venue slot under Schedule; two readiness
            checks assigned to the venue team and the home club; one late-change exception awaiting acknowledgment; and
            one recorded decision with the organization that made it. Names and times are invented for illustration.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
