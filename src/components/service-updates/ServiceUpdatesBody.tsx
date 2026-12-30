import Link from "next/link";
import { line, pageBg, Photo, wrapBody } from "./shared";
import { UpdatesFeed } from "./UpdatesFeed";

const templateSteps = [
  "Reference, title and category",
  "Published at and last reviewed",
  "Affected scope",
  "Change and impact (no outage claim unless substantiated)",
  "Recommended action",
  'Next communication, or "No verified next update time is available"',
  "Revision and correction history",
];

export function ServiceUpdatesBody() {
  return (
    <section className={`${pageBg} pt-[43px] pb-[64px]`}>
      <div className={`${wrapBody} grid gap-8 lg:grid-cols-[280px_minmax(0,1fr)] lg:items-start lg:gap-[10px]`}>
        <aside aria-label="Related" className="space-y-[18px]">
          <section className={`flex flex-col gap-[10px] rounded-[16px] border ${line} bg-white p-[25px]`}>
            <h2 className="font-heading text-[19px] font-extrabold text-[#24163A]">Correction log</h2>
            <p className="text-[14px] font-normal leading-[1.6] tracking-[-0.008em] text-[#4A4458]">
              Published corrections and revisions
              <br className="hidden lg:block" /> stay traceable. Nothing disappears
              <br className="hidden lg:block" /> quietly.
            </p>
            <div className="rounded-[12px] border border-dashed border-[#B9B0CF] bg-[#FAF9F4] px-[17px] py-[14.5px]">
              <p className="text-[14.5px] font-normal leading-[1.6] text-[#24163A]">
                [Verified revision entries]
              </p>
            </div>
          </section>

          <section className={`flex flex-col gap-[10px] rounded-[16px] border ${line} bg-white p-[25px]`}>
            <h2 className="font-heading text-[19px] font-extrabold text-[#24163A]">Related paths</h2>
            <Link
              href="/help-center"
              className="block py-[11.5px] text-[16px] font-semibold text-[#24163A] underline underline-offset-2 hover:text-brand-blue"
            >
              Help Center
            </Link>
            <p className="text-[13px] font-normal leading-[1.5] text-[#5D5670]">
              Links appear only when their
              <br className="hidden lg:block" /> destinations are live.
            </p>
          </section>

          <div className="grid grid-cols-1 gap-[18px] sm:grid-cols-3 lg:grid-cols-1">
            <Photo
              src="/images/service-updates/sidebar-tennis-lunge.webp"
              alt="A tennis player in white kit lunging for an overhead shot"
              sizes="(min-width: 1024px) 280px, 95vw"
              className="aspect-[280/277] w-full rounded-[10px] lg:h-[277px] lg:aspect-auto"
            />
            <Photo
              src="/images/service-updates/sidebar-pole-vault.webp"
              alt="A pole vaulter suspended upside down while gripping a bending pole"
              sizes="(min-width: 1024px) 280px, 95vw"
              className="aspect-[280/302] w-full rounded-[10px] lg:h-[302px] lg:aspect-auto"
            />
            <Photo
              src="/images/service-updates/sidebar-boxing-ring.webp"
              alt="A boxer celebrating fiercely in the center of a crowded arena ring"
              sizes="(min-width: 1024px) 280px, 95vw"
              className="aspect-[280/348] w-full rounded-[10px] lg:h-[348px] lg:aspect-auto"
            />
          </div>
        </aside>

        <div>
          <UpdatesFeed />

          <section
            aria-labelledby="det-h"
            className={`mt-[28px] rounded-[16px] border ${line} bg-white p-[25px]`}
          >
            <h2 id="det-h" className="font-heading text-[22px] font-extrabold text-[#24163A]">
              Update detail template
            </h2>
            <p className="mt-[10px] text-[14.5px] font-normal leading-[1.6] text-[#4A4458]">
              Each detail page follows this order. Nothing is shown unless operations has verified it.
            </p>
            <ol className="mt-[12px] list-none space-y-[5px] text-[15px] font-normal leading-[1.55] text-[#24163A]">
              {templateSteps.map((step) => (
                <li key={step} className="flex items-start gap-[6px]">
                  <span aria-hidden="true" className="shrink-0">
                    1.
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </section>

          <section aria-labelledby="arc-h" className="mt-[28px] space-y-[12px]">
            <h2 id="arc-h" className="font-heading text-[22px] font-extrabold text-[#24163A]">
              Earlier service updates
            </h2>
            <div className="rounded-[12px] border border-dashed border-[#B9B0CF] bg-[#FAF9F4] px-[17px] py-[14.5px]">
              <p className="text-[14.5px] font-normal leading-[1.6] text-[#24163A]">
                [Archive of approved records, shown only if they exist]
              </p>
            </div>
            <nav aria-label="Pagination" className="flex items-center gap-[10px]">
              <button
                type="button"
                disabled
                aria-disabled="true"
                className="inline-flex cursor-default items-center justify-center rounded-[10px] border-2 border-[#24163A] px-[24px] py-[11.5px] font-heading text-[15.5px] font-bold text-[#24163A]"
              >
                Previous
              </button>
              <button
                type="button"
                disabled
                aria-disabled="true"
                className="inline-flex cursor-default items-center justify-center rounded-[10px] border-2 border-[#24163A] px-[24px] py-[11.5px] font-heading text-[15.5px] font-bold text-[#24163A]"
              >
                Next
              </button>
            </nav>
          </section>
        </div>
      </div>
    </section>
  );
}
