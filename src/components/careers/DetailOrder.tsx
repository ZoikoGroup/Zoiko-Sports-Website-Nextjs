import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { cream, Lead, line, sectionPad, SectionTitle, wrap } from "./shared";

const steps = [
  {
    title: "Role, title & employer",
    text: "The exact approved title and the legal employing entity for that specific role, not just the Zoiko Sports brand.",
  },
  {
    title: "Location & arrangement",
    text: "Verified city, region or country and work arrangement from the role record only — never inferred from a headquarters address.",
  },
  {
    title: "Responsibilities & qualifications",
    text: "Approved duties and essential requirements, without implying eligibility, sponsorship or seniority that wasn’t reviewed.",
  },
  {
    title: "Compensation, if approved",
    text: "Complete pay range, currency and period only once legally cleared for that role and jurisdiction — otherwise withheld, never estimated.",
  },
  {
    title: "Apply & handoff",
    text: "A single allowlisted, tested application link with a clear notice before you leave the Zoiko Sports site.",
  },
  {
    title: "Dates & closure",
    text: "Accurate post and close dates in the applicable time zone; the listing and its Apply action disappear together once closed.",
  },
];

export function DetailOrder() {
  return (
    <section className={`border-b ${line} bg-white ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[760px]">
          <SectionTitle>How a single verified role would read in detail.</SectionTitle>
          <Lead className="mt-3.5">
            Every opening follows the same order — who would legally employ you stays separate from the role itself, and
            the application handoff sits last, never first.
          </Lead>
        </Reveal>

        <RevealGroup className={`mt-8 overflow-hidden rounded-2xl border ${line} ${cream}`}>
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
      </div>
    </section>
  );
}
