import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { cream, divider, Lead, line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

const roles = [
  {
    title: "Monitoring analyst (proposed)",
    text: "Validates permitted source health and freshness before anything can publish.",
    note: "Cannot self-approve public incident claims.",
  },
  {
    title: "Operations incident lead (proposed)",
    text: "Opens a private incident draft and assigns impact assessment.",
    note: "Cannot unilaterally assert confirmed facts or bypass review.",
  },
  {
    title: "Release publisher (proposed)",
    text: "Publishes approved status updates and emergency withdrawals per gate.",
    note: "Cannot alter underlying evidence or approval record.",
  },
];

export function PublishingRoles() {
  return (
    <section className={`border-b ${line} bg-white ${divider} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[760px]">
          <SectionTitle>Publishing has named, limited roles.</SectionTitle>
          <Lead className="mt-3.5">
            Every status and incident task has an accountable owner and an explicit limit — not a shared editor login.
          </Lead>
        </Reveal>

        <div className="mt-9 grid gap-6 lg:grid-cols-[1fr_302px]">
          <RevealGroup className="grid gap-6 sm:grid-cols-3">
            {roles.map((r) => (
              <RevealItem
                key={r.title}
                className={`flex h-full flex-col rounded-[14px] border ${line} ${cream} p-[26px] transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_18px_40px_-24px_rgba(29,20,51,0.35)]`}
              >
                <h3 className="font-heading text-[17px] font-bold leading-[1.3] text-[#24163A]">{r.title}</h3>
                <p className="mt-2.5 flex-1 text-[14px] leading-[1.55] text-ink-muted">{r.text}</p>
                <p className={`mt-4 border-t ${line} pt-2.5 text-[12px] italic leading-[1.5] text-[#9C96A8]`}>
                  {r.note}
                </p>
              </RevealItem>
            ))}
          </RevealGroup>

          <Reveal delay={0.15} className="min-h-[209px]">
            <Photo
              src="/images/system-status/roles-table-tennis-ready.webp"
              alt="A table tennis player in a pink and yellow jersey preparing a backhand return"
              sizes="(min-width: 1024px) 302px, 95vw"
              imgClassName="object-top"
              className={`h-full min-h-[209px] w-full border ${line}`}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
