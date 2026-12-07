import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { cream, Lead, line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

const roles = [
  {
    title: "Anonymous visitor",
    can: "Read only the eligible index and published, version-matched guides.",
    cannot: "No draft, tenant, pilot, evidence or restricted-support content.",
  },
  {
    title: "League organizer reader",
    can: "Read approved role-specific guides for verified released scope.",
    cannot: "Cannot act as venue operator or infer approvals from guide copy.",
  },
  {
    title: "Official / event staff reader",
    can: "Read only approved public scope, where applicable.",
    cannot: "Not automatically granted a live product account or employment role.",
  },
  {
    title: "Venue operator reader",
    can: "Read preparation and handoff guidance relevant to the role.",
    cannot: "No software venue-safety certification — local authority stays human.",
  },
];

export function ReaderRoles() {
  return (
    <section className={`border-y ${line} bg-white ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[740px]">
          <SectionTitle>Every reader role has an explicit boundary.</SectionTitle>
          <Lead className="mt-3.5">
            A role can read role-appropriate guidance. None of these roles can infer approvals, bypass access or claim
            another organization&apos;s records from guide copy.
          </Lead>
        </Reveal>

        <div className="mt-9 grid gap-6 lg:grid-cols-[1fr_627px]">
          <RevealGroup className="grid gap-6 sm:grid-cols-2">
            {roles.map((r) => (
              <RevealItem
                key={r.title}
                className={`flex h-full flex-col rounded-[14px] border ${line} ${cream} p-6 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_18px_40px_-24px_rgba(29,20,51,0.35)]`}
              >
                <h3 className="font-heading text-[15.5px] font-bold text-[#24163A]">{r.title}</h3>
                <p className="mt-2.5 flex-1 text-[14px] leading-[1.55] text-ink-muted">{r.can}</p>
                <p className={`mt-3.5 border-t ${line} pt-2.5 text-[12.5px] italic leading-[1.55] text-[#9C96A8]`}>
                  {r.cannot}
                </p>
              </RevealItem>
            ))}
          </RevealGroup>

          <Reveal delay={0.2} className="min-h-[300px]">
            <Photo
              src="/images/product-guides/roles-mma-flying-knee.webp"
              alt="A mixed martial artist throwing a flying knee at an opponent inside the cage"
              sizes="(min-width: 1024px) 627px, 95vw"
              imgClassName="object-[50%_40%]"
              className={`h-full min-h-[300px] w-full border ${line}`}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
