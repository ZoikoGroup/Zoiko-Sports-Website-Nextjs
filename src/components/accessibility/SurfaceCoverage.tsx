import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { divider, Lead, sectionPad, SectionTitle, StatusPill, wrap } from "./shared";

const surfaces = [
  { title: "Public website", text: "Marketing and Trust-center pages, including this statement.", status: "Not yet evaluated" },
  { title: "Authenticated product", text: "The signed-in Zoiko Sports operating application.", status: "Not yet evaluated" },
  { title: "Mobile web", text: "Responsive behavior on phones and tablets.", status: "Not yet evaluated" },
  { title: "Documents & downloads", text: "PDFs and other downloadable files linked from the site.", status: "Not yet evaluated" },
  { title: "Support & contact channels", text: "Forms, inboxes and reporting routes used to reach us.", status: "Under review" },
];

export function SurfaceCoverage() {
  return (
    <section className={`bg-white ${divider} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[780px]">
          <SectionTitle>Surface coverage map.</SectionTitle>
          <Lead className="mt-4">
            The public website, the authenticated product, mobile web, downloadable documents and support channels are
            reviewed and reported on separately. A result for one surface is never presented as coverage for another.
          </Lead>
        </Reveal>

        <RevealGroup className="mt-9 grid gap-1 sm:grid-cols-2 lg:grid-cols-5">
          {surfaces.map((s) => (
            <RevealItem
              key={s.title}
              className="flex h-full flex-col items-start border border-t-2 border-[#24173f]/80 border-t-[#24173f] bg-white px-5 py-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-24px_rgba(29,20,51,0.35)]"
            >
              <h3 className="font-heading text-[15px] font-semibold text-ink">{s.title}</h3>
              <p className="mt-2 flex-1 text-[13px] leading-[1.6] text-ink-muted">{s.text}</p>
              <div className="mt-3">
                <StatusPill>{s.status}</StatusPill>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
