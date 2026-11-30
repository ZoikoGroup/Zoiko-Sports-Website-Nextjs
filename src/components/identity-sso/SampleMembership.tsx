import { Reveal } from "@/components/ui/Reveal";
import { altBg, divider, Label, Lead, line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

const fields = [
  { label: "Identity", value: "alex@northfieldclub.example (fictional), verified by a customer IdP" },
  { label: "Organization membership", value: "Northfield Club — active, approved by the club administrator" },
  { label: "Event entitlement", value: "Riverside Invitational — read-only, club-scoped records" },
  { label: "Status", value: "Fictional static illustration — not a live login or connection" },
];

export function SampleMembership() {
  return (
    <section className={`${altBg} ${divider} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[720px]">
          <span className="inline-block rounded-full bg-[#ECEAE3] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-ink/50">
            Illustrative scenario · Fictional static sample
          </span>
          <SectionTitle className="mt-3">A sample membership, not a live login.</SectionTitle>
          <Lead className="mt-4">
            No identity provider, login success or credential is demonstrated by this sample. It illustrates the
            organization, event and role boundaries any future design would require.
          </Lead>
        </Reveal>

        <div className="mt-8 grid gap-7 lg:grid-cols-[505px_1fr]">
          <Reveal className={`rounded-2xl border ${line} bg-white px-6 py-7 sm:px-8`}>
            <h3 className="pb-4 font-heading text-[15px] font-semibold text-ink">
              Riverside Invitational · Northfield Arena
            </h3>
            <dl>
              {fields.map((f) => (
                <div key={f.label} className={`border-t ${line} py-4`}>
                  <dt>
                    <Label className="!text-[10.5px] !tracking-[0.1em]">{f.label}</Label>
                  </dt>
                  <dd className="mt-1 text-[14px] font-medium leading-[1.5] text-ink/85">{f.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={0.1}>
            <Photo
              src="/images/sso/sample-baseball-pitcher.webp"
              alt="A baseball pitcher in a red cap and white jersey number 11 raising his arms into his windup"
              sizes="(min-width: 1024px) 710px, 92vw"
              className={`aspect-[707/361] w-full border ${line} lg:aspect-auto lg:h-full lg:min-h-[340px]`}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
