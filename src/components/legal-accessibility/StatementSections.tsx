import { pageBg, Photo, wrapWide } from "./shared";

const limitationRows = [
  { term: "Barrier ID", detail: "[Barrier ID]" },
  { term: "User impact", detail: "[Who is affected and how]" },
  { term: "Task affected", detail: "[Task affected]" },
  { term: "Workaround", detail: "[Workaround]" },
  { term: "Review state", detail: "[Review state]" },
];

export function StatementSections() {
  return (
    <>
      <section className={`${pageBg} py-[43px]`}>
        <div
          className={`${wrapWide} grid items-center gap-8 lg:grid-cols-[minmax(0,794px)_minmax(0,397px)] lg:gap-[49px]`}
        >
          <div className="space-y-[28px]">
            <h2 className="font-heading text-[32px] font-extrabold leading-[1.2] text-[#24163A]">
              Standard and methods
            </h2>
            <p className="text-[16px] font-normal leading-[1.7] text-[#24163A]">
              Our design target is WCAG 2.2 level AA. That is a goal, not a statement that every page meets it. Testing
              <br className="hidden lg:block" /> methods are listed only when there is evidence.
            </p>
            <div className="rounded-[12px] border border-dashed border-[#B9B0CF] bg-[#FAF9F4] px-[17px] py-[15px]">
              <p className="text-[15px] leading-[1.65] text-[#24163A]">
                <strong className="font-bold">[Evidenced methods]</strong> Audits, design standards, training and tested
                browser and assistive-technology
                <br className="hidden lg:block" /> combinations, listed only when verified.
              </p>
            </div>
          </div>

          <Photo
            src="/images/legal-accessibility/standard-pole-vault.webp"
            alt="A pole vaulter clearing the crossbar against a clear light blue sky"
            sizes="(min-width: 1024px) 397px, 95vw"
            className="aspect-[397/228] w-full rounded-[10px] bg-[#ECCECE] lg:h-[228px] lg:aspect-auto"
          />
        </div>
      </section>

      <section className={`${pageBg} pt-[29px] pb-[30px]`}>
        <div className={wrapWide}>
          <h2 className="font-heading text-[32px] font-extrabold leading-[1.2] text-[#24163A]">
            Known accessibility limitations
          </h2>
          <p className="mt-[28px] max-w-[760px] text-[16px] font-normal leading-[1.7] text-[#4A4458]">
            Each item shows who it affects, the task, a workaround and its review state. Published after owner review.
          </p>

          <div className="mt-[28px] grid gap-[20px] lg:grid-cols-2">
            <dl className="space-y-[10px] rounded-[16px] border border-dashed border-[#B9B0CF] bg-[#FAF9F4] p-[27px]">
              {limitationRows.map((row) => (
                <div key={row.term} className="grid grid-cols-[118px_1fr] items-baseline gap-[10px]">
                  <dt className="text-[12px] font-bold uppercase tracking-[0.0333em] text-[#5D5670]">{row.term}</dt>
                  <dd className="text-[14px] font-semibold text-[#24163A]">{row.detail}</dd>
                </div>
              ))}
            </dl>

            <div className="overflow-hidden rounded-[16px] border border-dashed border-[#B9B0CF] bg-[#FAF9F4]">
              <Photo
                src="/images/legal-accessibility/limitations-discus-throw.webp"
                alt="A discus thrower in a blue singlet rotating inside the throwing cage"
                sizes="(min-width: 1024px) 610px, 95vw"
                className="aspect-[610/184] h-full min-h-[184px] w-full lg:aspect-auto"
              />
            </div>
          </div>
        </div>
      </section>

      <section className={`${pageBg} pt-[37px] pb-[36px]`}>
        <div
          className={`${wrapWide} grid items-center gap-8 lg:grid-cols-[minmax(0,794px)_minmax(0,405px)] lg:gap-[41px]`}
        >
          <div className="space-y-[28px]">
            <h2 className="font-heading text-[32px] font-extrabold leading-[1.2] text-[#24163A]">
              Accessible alternatives
            </h2>
            <p className="text-[16px] font-normal leading-[1.7] text-[#4A4458]">
              Where an essential task is blocked, a real alternative is listed here. Only alternatives we can actually
              <br className="hidden lg:block" /> deliver, through confirmed channels.
            </p>
            <div className="rounded-[12px] border border-dashed border-[#B9B0CF] bg-[#FAF9F4] px-[17px] py-[15px]">
              <p className="text-[15px] font-normal leading-[1.65] text-[#24163A]">
                [Operationally deliverable alternative and its confirmed channel]
              </p>
            </div>
          </div>

          <Photo
            src="/images/legal-accessibility/alternatives-javelin-launch.webp"
            alt="A javelin athlete in a blue and yellow vest releasing a throw in a crowded stadium"
            sizes="(min-width: 1024px) 405px, 95vw"
            className="aspect-[405/203] w-full rounded-[10px] lg:h-[203px] lg:aspect-auto"
          />
        </div>
      </section>

      <section id="accessible-help" className={`scroll-mt-28 ${pageBg} py-[43px]`}>
        <div className={wrapWide}>
          <div className="rounded-[16px] bg-[#F1EEF8] px-6 py-[28px] sm:px-[32px] lg:flex lg:min-h-[153px] lg:items-center lg:justify-between lg:gap-8">
            <div className="space-y-[7px]">
              <h2 className="font-heading text-[32px] font-extrabold leading-[1.2] text-[#24163A]">
                Need accessible assistance?
              </h2>
              <p className="text-[15.5px] font-normal leading-[25.56px] text-[#24163A]">
                Ask for help using Zoiko Sports in a way that works for you. No response time is promised
                <br className="hidden lg:block" /> until Support approves the wording.
              </p>
            </div>

            <div className="mt-5 rounded-[10px] border border-[#B9B0CF] bg-white pt-[12px] pr-[46.5px] pb-[13.5px] pl-[15px] lg:mt-0 lg:mr-[154px] lg:shrink-0">
              <p className="text-[14px] font-normal leading-[21.69px] text-[#24163A]">
                The help link appears here once a working,
                <br className="hidden sm:block" /> verified contact route exists.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
