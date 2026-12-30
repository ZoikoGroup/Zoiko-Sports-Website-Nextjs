import { line, pageBg, Photo, wrapWide } from "./shared";

const scopeItems = [
  {
    term: "Covered",
    termPad: "pr-[52.77px]",
    detail: "[verified sites, language variants and surfaces]",
  },
  {
    term: "Excluded",
    termPad: "pr-[46.95px]",
    detail: "[verified exclusions]",
  },
  {
    term: "Pending review",
    termPad: "pr-[6.78px]",
    detail: "[surfaces awaiting evaluation]",
  },
];

export function ScopeAndStatus() {
  return (
    <section className={`${pageBg} pt-[43px] pb-[42px]`}>
      <div
        className={`${wrapWide} grid gap-[24px] lg:grid-cols-[minmax(0,350fr)_minmax(0,554fr)_minmax(0,288fr)] lg:items-stretch`}
      >
        <div className={`flex flex-col gap-[10px] rounded-[16px] border ${line} bg-white p-[27px] lg:min-h-[290px]`}>
          <h2 className="font-heading text-[32px] font-extrabold leading-[1.2] text-[#24163A]">
            Statement scope
          </h2>
          <p className="text-[15px] font-normal leading-[24px] text-[#4A4458]">
            Which Zoiko Sports sites and services this statement covers, excludes,
            <br className="hidden lg:block" /> and has pending review.
          </p>
          <dl className="space-y-[8px]">
            {scopeItems.map((item) => (
              <div key={item.term} className="flex flex-wrap items-baseline gap-x-[10px] gap-y-[2px]">
                <dt
                  className={`${item.termPad} text-[12px] font-bold uppercase tracking-[0.0333em] text-[#5D5670]`}
                >
                  {item.term}
                </dt>
                <dd className="text-[14px] font-semibold text-[#24163A]">{item.detail}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className={`rounded-[16px] border ${line} bg-white p-[27px] lg:min-h-[290px]`}>
          <h2 className="font-heading text-[32px] font-extrabold leading-[1.2] text-[#24163A]">
            Evaluation status
          </h2>
          <p className="mt-[9px] text-[15px] font-semibold leading-[26.39px] text-[#24163A] xl:text-[15.5px]">
            <span className="xl:whitespace-nowrap">
              Not yet evaluated. We are working toward WCAG 2.2 AA. We make
            </span>
            <br className="hidden xl:block" />{" "}
            <span className="xl:whitespace-nowrap">
              no conformance claim, and we want to hear about barriers you find.
            </span>
          </p>
          <p className="mt-[11px] text-[13.5px] font-normal leading-[20.92px] text-[#5D5670]">
            No certification or conformance badge is shown. Dates appear only when verified.
          </p>
        </div>

        <Photo
          src="/images/legal-accessibility/scope-high-jump.webp"
          alt="A high jumper in a red and white uniform arching backward over the crossbar"
          sizes="(min-width: 1024px) 296px, 95vw"
          className="aspect-[296/290] w-full rounded-[10px] lg:h-[290px] lg:aspect-auto"
        />
      </div>
    </section>
  );
}
