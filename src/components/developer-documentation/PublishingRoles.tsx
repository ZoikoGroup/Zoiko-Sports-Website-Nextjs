import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { cream, divider, Lead, line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

const roles = [
  {
    title: "Technical evaluator",
    text: "Reads published scope and version coverage to judge fit.",
    note: "No account or token claims until identity infrastructure exists.",
  },
  {
    title: "Security / privacy reviewer",
    text: "Verifies scopes, retention, secret handling and data rights.",
    note: "No customer secrets collected through this page.",
  },
  {
    title: "API technical owner",
    text: "Validates specification, fixtures and version coverage against source contracts.",
    note: "Cannot bypass Security/Legal release gates.",
  },
];

const card = `flex h-full flex-col rounded-2xl border ${line} ${cream} px-6 py-7 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_18px_40px_-24px_rgba(29,20,51,0.35)]`;

export function PublishingRoles() {
  return (
    <section className={`bg-white ${divider} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[770px]">
          <SectionTitle>Publishing has named, limited roles.</SectionTitle>
          <Lead className="mt-4">
            Every documentation task has an accountable owner and an explicit limit — not just an editor with publish
            access.
          </Lead>
        </Reveal>

        <RevealGroup className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {roles.map((r) => (
            <RevealItem key={r.title} className={card}>
              <h3 className="font-heading text-[16px] font-semibold text-ink">{r.title}</h3>
              <p className="mt-3 flex-1 text-[14px] leading-[1.6] text-ink-muted">{r.text}</p>
              <p className={`mt-4 border-t ${line} pt-4 text-[12px] italic leading-[1.55] text-ink/45`}>{r.note}</p>
            </RevealItem>
          ))}

          <RevealItem className="min-h-[208px]">
            <Photo
              src="/images/developer-documentation/roles-speed-skater.webp"
              alt="A short-track speed skater leaning low into a turn with a hand on the ice"
              sizes="(min-width: 1024px) 292px, (min-width: 640px) 46vw, 92vw"
              className={`h-full min-h-[208px] w-full border ${line}`}
            />
          </RevealItem>
        </RevealGroup>
      </div>
    </section>
  );
}
