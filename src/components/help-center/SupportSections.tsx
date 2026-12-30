import Link from "next/link";
import { line, pageBg, Photo, wrapBody } from "./shared";

const categories = [
  {
    title: "[Competition\ncoordination]",
    summary: "[Maintained category summary]",
    guides: ["[Published guide title]", "[Published guide title]", "[Published guide title]"],
  },
  {
    title: "[Venue coordination]",
    summary: "[Maintained category summary]",
    guides: ["[Published guide title]", "[Published guide title]", "[Published guide title]"],
  },
  {
    title: "[Planning an event]",
    summary: "[Maintained category summary]",
    guides: ["[Published guide title]", "[Published guide title]", "[Published guide title]"],
  },
];

const articles = [
  { audience: "For: Public" },
  { audience: "For: Organizers" },
  { audience: "For: Pilot participants" },
  { audience: "For: Venue operators" },
];

const questions = [
  "What does this Help Center cover?",
  "Is there a service-level or support-hours commitment?",
  "How do I report a security issue?",
];

export function SupportSections() {
  return (
    <>
      <section className={`${pageBg} py-[43px]`}>
        <div className={wrapBody}>
          <h2 className="font-heading text-[32px] font-extrabold leading-[1.2] text-[#24163A]">
            Browse help by task
          </h2>
          <p className="mt-[28px] max-w-[709px] text-[16px] font-normal leading-[1.7] text-[#4A4458]">
            Categories appear only when they are maintained. Topic names below are illustrative placeholders.
          </p>

          <div className="mt-[28px] grid gap-[18px] sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((cat) => (
              <section
                key={cat.title}
                className={`flex flex-col rounded-[16px] border ${line} bg-white p-[25px] lg:min-h-[283.69px]`}
              >
                <h3 className="whitespace-pre-line font-heading text-[19px] font-extrabold text-[#24163A]">
                  {cat.title}
                </h3>
                <p className="mt-[10px] text-[14px] font-normal leading-[21.69px] text-[#4A4458]">
                  {cat.summary}
                </p>
                <ul className="mt-[18px] space-y-[2px]">
                  {cat.guides.map((guide, i) => (
                    <li key={`${cat.title}-${i}`}>
                      <span className="block py-[12px] text-[15px] font-semibold text-[#24163A] underline underline-offset-2">
                        {guide}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>
            ))}

            <div className={`overflow-hidden rounded-[16px] border ${line} bg-white`}>
              <Photo
                src="/images/help-center/browse-baseball-pitch.webp"
                alt="A baseball pitcher in a grey jersey throwing toward home plate"
                sizes="(min-width: 1024px) 297px, 95vw"
                className="aspect-[296.5/283.69] h-full min-h-[283.69px] w-full lg:aspect-auto"
              />
            </div>
          </div>
        </div>
      </section>

      <section className={`${pageBg} pt-[33px] pb-[34px]`}>
        <div className={wrapBody}>
          <h2 className="font-heading text-[32px] font-extrabold leading-[1.2] text-[#24163A]">
            Approved articles
          </h2>
          <p className="mt-[28px] max-w-[760px] text-[16px] font-normal leading-[1.7] text-[#4A4458]">
            Only current, published guides for released features appear. Each shows who it is for.
          </p>

          <div className="mt-[28px] grid gap-[18px] lg:grid-cols-3">
            <div className="grid gap-[18px] sm:grid-cols-2 lg:col-span-2">
              {articles.map((art) => (
                <article
                  key={art.audience}
                  className="flex flex-col gap-[10px] rounded-[16px] border border-dashed border-[#B9B0CF] bg-[#FAF9F4] p-[25px]"
                >
                  <h3 className="font-heading text-[18px] font-extrabold text-[#24163A] underline underline-offset-2">
                    [Task-language article title]
                  </h3>
                  <p className="text-[14.5px] font-normal leading-[1.6] text-[#4A4458]">
                    [One sentence on the outcome this guide
                    <br className="hidden lg:block" /> enables.]
                  </p>
                  <span className="inline-flex w-fit rounded-full border border-[#B9B0CF] px-[11px] py-[5px] text-[12px] font-bold text-[#4A3A66]">
                    {art.audience}
                  </span>
                </article>
              ))}
            </div>

            <div className="overflow-hidden rounded-[16px] border border-dashed border-[#B9B0CF] bg-[#FAF9F4]">
              <Photo
                src="/images/help-center/articles-basketball-drive.webp"
                alt="A basketball player in a yellow and purple jersey dribbling down the court"
                sizes="(min-width: 1024px) 402px, 95vw"
                className="aspect-[401.33/348.75] h-full min-h-[348.75px] w-full lg:aspect-auto"
              />
            </div>
          </div>
        </div>
      </section>

      <section className={`${pageBg} py-[26px]`}>
        <div className={wrapBody}>
          <h2 className="font-heading text-[32px] font-extrabold leading-[1.2] text-[#24163A]">
            Need more help?
          </h2>

          <div className="mt-[28px] grid gap-[20px] lg:grid-cols-2">
            <section
              className={`flex flex-col gap-[10px] rounded-[16px] border ${line} bg-white px-[25px] pt-[25px] pb-[52px]`}
            >
              <h3 className="font-heading text-[19px] font-extrabold text-[#24163A]">
                Interested in a pilot?
              </h3>
              <p className="text-[14.5px] font-normal leading-[1.6] text-[#4A4458]">
                For organizations exploring Zoiko Sports. This is a sales inquiry, not product
                <br className="hidden lg:block" /> support.
              </p>
              <div className="pt-[2px]">
                <Link
                  href="/solutions/pilot-program"
                  className="inline-flex items-center justify-center rounded-[10px] bg-[#FDCF24] px-[22px] py-[13.5px] font-heading text-[15.5px] font-bold text-[#24163A] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#f5c400]"
                >
                  Discuss a pilot
                </Link>
              </div>
            </section>

            <div className={`overflow-hidden rounded-[16px] border ${line} bg-white`}>
              <Photo
                src="/images/help-center/help-muay-thai-spar.webp"
                alt="Two Muay Thai fighters exchanging a high kick during a bout"
                sizes="(min-width: 1024px) 610px, 95vw"
                className="aspect-[610/217] h-full min-h-[217px] w-full lg:aspect-auto"
              />
            </div>
          </div>
        </div>
      </section>

      <section className={`${pageBg} py-[34px]`}>
        <div
          className={`${wrapBody} grid items-center gap-8 lg:grid-cols-[minmax(0,760px)_minmax(0,453px)] lg:gap-[27px]`}
        >
          <div className="space-y-[14px]">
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
                    Approved support guidance is published here once maintained and reviewed.
                  </p>
                </details>
              ))}
            </div>
          </div>

          <Photo
            src="/images/help-center/questions-basketball-dunk.webp"
            alt="A basketball player finishing a high-flying shot toward the hoop in a packed arena"
            sizes="(min-width: 1024px) 453px, 95vw"
            className="aspect-[453/246] w-full rounded-[10px] lg:h-[246px] lg:aspect-auto"
          />
        </div>
      </section>
    </>
  );
}
