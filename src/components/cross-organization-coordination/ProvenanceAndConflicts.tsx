import { Reveal } from "@/components/ui/Reveal";
import { altBg, divider, line, Photo, sectionPad, wrap } from "./shared";

const conflicts = [
  {
    title: "A participant from another event tries to open this one",
    text: "Access is denied without revealing that the event exists.",
  },
  {
    title: "A venue operator tries to approve the official start",
    text: "The decision control is read-only, and the responsible approver is named.",
  },
  {
    title: "A stale approval is still waiting when the event changes",
    text: "It goes back for re-review. It does not carry over.",
  },
  {
    title: "Two organizations submit competing changes",
    text: "Both proposals stay attributable and a person reconciles them. No last write silently wins.",
  },
  {
    title: "A message about the change fails to deliver",
    text: "It shows as failed or unknown, with a manual follow-up route. It is never marked complete.",
  },
];

export function ProvenanceAndConflicts() {
  return (
    <section className={`${divider} border-b ${line} bg-white ${sectionPad}`}>
      <div className={`${wrap} grid gap-8 lg:grid-cols-2 lg:items-start`}>
        <Reveal>
          <h2 className="text-[clamp(1.7rem,3vw,2rem)] font-extrabold leading-[1.2] tracking-tight text-[#24163A]">
            Decision provenance.
          </h2>
          <p className="mt-3.5 text-[15.5px] leading-[1.65] text-[#4A4458]">
            Each approved change would carry the record below. This is the proposed model, not a verified one.
          </p>

          <Photo
            src="/images/cross-organization-coordination/provenance-tennis-volley.webp"
            alt="A tennis player in a white and black outfit lunging to strike a low volley on a green court"
            sizes="(min-width: 1024px) 615px, 95vw"
            imgClassName="object-[50%_15%]"
            className={`mt-6 aspect-[615/357] w-full rounded-[14px] border ${line} ${altBg}`}
          />
        </Reveal>

        <Reveal delay={0.1}>
          <h2 className="text-[clamp(1.7rem,3vw,2rem)] font-extrabold leading-[1.2] tracking-tight text-[#24163A]">
            When things conflict.
          </h2>
          <p className="mt-3.5 text-[15.5px] leading-[1.65] text-[#4A4458]">
            The safe response is named for each case. Nothing is overwritten silently, and nothing is shown as complete
            when it is not.
          </p>

          <ul className="mt-6 space-y-3">
            {conflicts.map((c) => (
              <li key={c.title} className={`rounded-xl border ${line} ${altBg} px-5 py-4`}>
                <h3 className="font-heading text-[14.5px] font-extrabold leading-[1.35] text-[#24163A]">{c.title}</h3>
                <p className="mt-1 text-[13.5px] leading-[1.5] text-[#4A4458]">{c.text}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
