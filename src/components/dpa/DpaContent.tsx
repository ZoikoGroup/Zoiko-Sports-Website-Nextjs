import { DpaRequestSection } from "./DpaRequestSection";
import { line, pageBg, Photo, wrapBody } from "./shared";

const tocItems = [
  { label: "Applicability", href: "#applicability" },
  { label: "Who contracts", href: "#who-contracts" },
  { label: "Roles and boundaries", href: "#roles-boundaries" },
  { label: "Scope and duration", href: "#scope-duration" },
  { label: "Schedules A–D", href: "#schedules" },
  { label: "Contract hierarchy", href: "#contract-hierarchy" },
  { label: "Request or execute", href: "#request-dpa" },
  { label: "Questions", href: "#questions" },
];

const contractRows = [
  { term: "Contracting entity", detail: "[verified legal entity]" },
  { term: "Service", detail: "[service in scope]" },
  { term: "Counterparty", detail: "[from signed agreement]" },
];

const schedules = [
  {
    code: "Schedule A",
    title: "Processing description",
    description: "Categories of data, data subjects, purpose and duration.",
    slot: "[Verified processing particulars]",
  },
  {
    code: "Schedule B",
    title: "Technical and organizational measures",
    description: "Safeguards signed by Security and Legal.",
    slot: "[Evidence-backed measures only]",
  },
  {
    code: "Schedule C",
    title: "Subprocessors",
    description: "Authorizations and notices, where they apply.",
    slot: "[Public or restricted variant]",
  },
  {
    code: "Schedule D",
    title: "International transfers",
    description: "Included only if legally applicable, with a selected mechanism.",
    slot: "[Transfer terms, if applicable]",
  },
];

const questions = [
  "Is this page a contract?",
  "Does my organization need one?",
  "Where are the subprocessors listed?",
];

export function DpaContent() {
  return (
    <section className={`${pageBg} pt-[71px] pb-[64px]`}>
      <div className={`${wrapBody} grid gap-8 lg:grid-cols-[240px_minmax(0,1fr)] lg:items-start lg:gap-[20px]`}>
        <nav
          aria-label="On this page"
          className={`rounded-[16px] border ${line} bg-white p-[23px] lg:sticky lg:top-28`}
        >
          <h2 className="font-heading text-[13px] font-extrabold uppercase tracking-[0.0769em] text-[#4A3A66]">
            On this page
          </h2>
          <ol className="mt-[12px] list-decimal space-y-[8px] pl-5 text-[14.5px] font-semibold text-[#24163A]">
            {tocItems.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="underline underline-offset-2 hover:text-brand-blue">
                  {item.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="space-y-[56px]">
          <section
            id="applicability"
            className="scroll-mt-28 grid gap-6 lg:grid-cols-[minmax(0,760px)_211px] lg:items-start lg:gap-[9px]"
          >
            <div className="space-y-[14px]">
              <h2 className="font-heading text-[32px] font-extrabold leading-[1.2] text-[#24163A]">
                When a processor DPA may be relevant
              </h2>
              <p className="text-[16px] font-normal leading-[1.7] text-[#4A4458]">
                A processor addendum can matter when an organization asks Zoiko Sports
                <br className="hidden lg:block" /> to handle personal data on its behalf. This is a general guide and
                not a
                <br className="hidden lg:block" /> legal determination. Your own counsel decides.
              </p>
              <div className="rounded-[12px] border border-dashed border-[#B9B0CF] bg-[#FAF9F4] px-[17px] py-[15px]">
                <p className="text-[15px] font-normal leading-[1.65] text-[#24163A]">
                  [Legal-approved, conditional applicability wording]
                </p>
              </div>
            </div>

            <Photo
              src="/images/dpa/applicability-hurdler.webp"
              alt="A track athlete clearing a blue and white hurdle at night"
              sizes="(min-width: 1024px) 211px, 95vw"
              className="aspect-[211/202] w-full rounded-[10px] lg:h-[202px] lg:aspect-auto"
            />
          </section>

          <section id="who-contracts" className="scroll-mt-28 space-y-[14px]">
            <h2 className="font-heading text-[32px] font-extrabold leading-[1.2] text-[#24163A]">
              Who contracts
            </h2>
            <p className="text-[16px] font-normal leading-[1.7] text-[#4A4458]">
              The contracting entity, service and counterparty come only from the
              <br className="hidden lg:block" /> authoritative contract registry. Zoiko Tech Inc. operates the platform.
              The
              <br className="hidden lg:block" /> contracting entity must be verified separately.
            </p>
            <dl className={`space-y-[10px] rounded-[16px] border ${line} bg-white p-[27px]`}>
              {contractRows.map((row, idx) => (
                <div
                  key={row.term}
                  className={`flex flex-wrap items-baseline justify-between gap-[4px] ${
                    idx > 0 ? "border-t border-[#ECE8E0] pt-[11px] pb-[10px]" : "py-[10px]"
                  }`}
                >
                  <dt className="text-[12px] font-bold uppercase tracking-[0.0417em] text-[#5D5670]">{row.term}</dt>
                  <dd className="text-[16px] font-bold text-[#24163A]">{row.detail}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section
            id="roles-boundaries"
            className="scroll-mt-28 grid gap-6 lg:grid-cols-[minmax(0,1fr)_325px] lg:items-start lg:gap-6"
          >
            <div className="space-y-[14px]">
              <h2 className="font-heading text-[32px] font-extrabold leading-[1.2] text-[#24163A]">
                Roles and boundaries
              </h2>
              <p className="text-[16px] font-normal leading-[1.7] text-[#4A4458]">
                Roles are decided case by case. Zoiko Sports does not claim one role for every activity. Some activities
                may involve an independent controller. Each signed scope sets the relationship.
              </p>
            </div>

            <Photo
              src="/images/dpa/roles-track-sprinter.webp"
              alt="A track sprinter accelerating down an outdoor lane in bright sunlight"
              sizes="(min-width: 1024px) 325px, 95vw"
              className="aspect-[325/133] w-full rounded-[10px] lg:h-[133px] lg:aspect-auto"
            />
          </section>

          <section id="scope-duration" className="scroll-mt-28 space-y-[14px]">
            <h2 className="font-heading text-[32px] font-extrabold leading-[1.2] text-[#24163A]">
              Scope and duration
            </h2>
            <p className="text-[16px] font-normal leading-[1.7] text-[#4A4458]">
              The schedules describe what is processed and for how long. No processing
              <br className="hidden lg:block" /> details are shown until Legal and Privacy verify them.
            </p>
            <div className="rounded-[12px] border border-dashed border-[#B9B0CF] bg-[#FAF9F4] px-[17px] py-[15px]">
              <p className="text-[15px] font-normal leading-[1.65] text-[#24163A]">
                [Verified scope and duration]
              </p>
            </div>
          </section>

          <section id="schedules" className="scroll-mt-28 space-y-[18px]">
            <h2 className="font-heading text-[32px] font-extrabold leading-[1.2] text-[#24163A]">
              Schedules and annexes
            </h2>
            <div className="space-y-[18px]">
              {schedules.map((s) => (
                <article
                  key={s.code}
                  className={`flex flex-col gap-[10px] rounded-[16px] border ${line} bg-white p-[27px]`}
                >
                  <p className="text-[12px] font-extrabold uppercase tracking-[0.0833em] text-[#4A3A66]">
                    {s.code}
                  </p>
                  <h3 className="font-heading text-[20px] font-extrabold text-[#24163A]">{s.title}</h3>
                  <p className="text-[14.5px] font-normal leading-[1.6] text-[#4A4458]">{s.description}</p>
                  <div className="rounded-[12px] border border-dashed border-[#B9B0CF] bg-[#FAF9F4] px-[17px] py-[14.5px]">
                    <p className="text-[13.5px] font-normal leading-[22.28px] text-[#24163A]">{s.slot}</p>
                  </div>
                  <div className="pt-0.5">
                    <span className="inline-flex items-center rounded-full border border-[#B9B0CF] px-[11px] py-[5px] text-[12px] font-bold text-[#4A3A66]">
                      ○ Restricted until approved
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section id="contract-hierarchy" className="scroll-mt-28 space-y-[14px]">
            <h2 className="font-heading text-[32px] font-extrabold leading-[1.2] text-[#24163A]">
              Contract hierarchy
            </h2>
            <p className="text-[16px] font-normal leading-[1.7] text-[#4A4458]">
              Which document takes precedence comes from the actual signed terms,
              <br className="hidden lg:block" /> including any pilot arrangement.
            </p>
            <div className="rounded-[12px] border border-dashed border-[#B9B0CF] bg-[#FAF9F4] px-[17px] py-[15px]">
              <p className="text-[15px] font-normal leading-[1.65] text-[#24163A]">
                [Precedence wording from the executed agreement]
              </p>
            </div>
          </section>

          <DpaRequestSection />

          <section className="space-y-[14px]">
            <h2 className="font-heading text-[32px] font-extrabold leading-[1.2] text-[#24163A]">
              Document and version
            </h2>
            <div className="rounded-[12px] border border-dashed border-[#B9B0CF] bg-[#FAF9F4] px-[17px] py-[15px]">
              <p className="text-[15px] font-normal leading-[1.65] text-[#24163A]">
                No downloadable document is offered in this release mode.
              </p>
            </div>
          </section>

          <section id="questions" className="scroll-mt-28 space-y-[14px]">
            <h2 className="font-heading text-[32px] font-extrabold leading-[1.2] text-[#24163A]">
              Questions
            </h2>
            <div className="space-y-[10px]">
              {questions.map((q) => (
                <details
                  key={q}
                  className={`rounded-[12px] border ${line} bg-white px-[19px] py-[5px]`}
                >
                  <summary className="cursor-pointer list-none py-[13.5px] text-[16px] font-bold text-[#24163A]">
                    {q}
                  </summary>
                  <p className="border-t border-[#ECE8E0] pt-3 pb-3.5 text-[14.5px] leading-[1.6] text-[#4A4458]">
                    Approved wording is published here once verified by Legal.
                  </p>
                </details>
              ))}
            </div>
          </section>
        </div>
      </div>
    </section>
  );
}
