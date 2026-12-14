import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { Lead, line, sectionPad, SectionTitle, wrap } from "./shared";

const modes = [
  {
    title: "CR0 Withheld (current)",
    text: "No public route, header/footer entry, sitemap, schema or open role.",
  },
  {
    title: "CR1 Content live",
    text: "Verified overview published, with no open role or apply action yet.",
  },
  {
    title: "CR2 Open positions",
    text: "Current approved job details and a secure, tested application handoff.",
  },
  {
    title: "CR3 Temporarily held",
    text: "Existing content paused; no stale role, Apply action or JobPosting schema.",
  },
  {
    title: "CR4 Withdrawn",
    text: "Closed or retracted roles are removed from index, schema, links and caches.",
  },
];

export function ReleaseModes() {
  return (
    <section id="release-modes" className={`scroll-mt-24 border-b ${line} bg-white ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[760px]">
          <SectionTitle>Five release modes govern every role.</SectionTitle>
          <Lead className="mt-3.5">
            One mode controls a role&apos;s card, detail page, search, schema and cache together — never a mix of states
            across surfaces. Design approval advances none of them.
          </Lead>
        </Reveal>

        <RevealGroup className="mt-8 grid gap-1 sm:grid-cols-2 lg:grid-cols-5">
          {modes.map((m) => (
            <RevealItem
              key={m.title}
              className="flex h-full flex-col border border-[#24163A]/70 border-t-[2.4px] border-t-[#24163A] bg-[#F6F5F0] px-5 py-6 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_18px_40px_-24px_rgba(29,20,51,0.35)]"
            >
              <h3 className="font-heading text-[14.5px] font-bold text-[#24163A]">{m.title}</h3>
              <p className="mt-2 text-[13px] leading-[1.55] text-ink-muted">{m.text}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
