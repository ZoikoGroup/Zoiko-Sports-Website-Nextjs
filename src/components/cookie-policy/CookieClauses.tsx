import Link from "next/link";
import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { altBg, line, Photo, wrap } from "./shared";

const tocItems = [
  { num: "01", id: "clause-01", title: "What these technologies do" },
  { num: "02", id: "clause-02", title: "Categories of technologies" },
  { num: "03", id: "clause-03", title: "Purpose examples" },
  { num: "04", id: "clause-04", title: "Technology inventory" },
  { num: "05", id: "clause-05", title: "Vendors and third parties" },
  { num: "06", id: "clause-06", title: "Retention and lifespan" },
  { num: "07", id: "clause-07", title: "Consent and legal bases" },
  { num: "08", id: "preferences", title: "How to change your preferences" },
  { num: "09", id: "clause-09", title: "Browser controls" },
  { num: "10", id: "clause-10", title: "Embedded content" },
  { num: "11", id: "clause-11", title: "Regional differences" },
  { num: "12", id: "clause-12", title: "Related documents" },
  { num: "13", id: "clause-13", title: "Questions and contact" },
  { num: "14", id: "clause-14", title: "Version and change log" },
];

const inventoryRows = [
  { term: "Provider", detail: "[Provider]" },
  { term: "Name", detail: "[Technology name]" },
  { term: "Function", detail: "[Function]" },
  { term: "Duration", detail: "[Observed duration]" },
  { term: "Evidence", detail: "[Evidence ID]" },
];

const vendorRows = [
  { term: "Vendor", detail: "[Actual third party]" },
  { term: "Data role", detail: "[Data role]" },
  { term: "Privacy link", detail: "[Signed-off link]" },
];

function PlaceholderClause({
  num,
  id,
  title,
  placeholder,
  rule,
  isFirst = false,
}: {
  num: string;
  id: string;
  title: string;
  placeholder: string;
  rule: string;
  isFirst?: boolean;
}) {
  return (
    <ClauseShell num={num} id={id} title={title} isFirst={isFirst}>
      <div className="rounded-xl border border-dashed border-[#B9B0CF] bg-[#FAF9F4] px-[19px] py-[17px]">
        <p className="text-[11px] font-extrabold uppercase tracking-[0.073em] text-[#4A3A66]">
          Legal-approved text goes here
        </p>
        <p className="mt-1.5 text-[16px] leading-[1.7] text-[#24163A]">{placeholder}</p>
      </div>
      <p className="text-[13px] leading-[1.5] text-[#5D5670]">
        <strong className="font-bold text-[#5D5670]">Content rule:</strong> {rule}
      </p>
    </ClauseShell>
  );
}

function ClauseShell({
  num,
  id,
  title,
  isFirst = false,
  children,
}: {
  num: string;
  id: string;
  title: string;
  isFirst?: boolean;
  children: ReactNode;
}) {
  return (
    <article id={id} className={`scroll-mt-28 py-8 ${isFirst ? "" : "border-t border-[#ECE8E0]"}`}>
      <div className="grid gap-5 lg:grid-cols-[44px_1fr] lg:items-start lg:gap-6">
        <span
          aria-hidden="true"
          className="font-heading text-[30px] font-extrabold leading-none tracking-[-0.033em] text-[#D9D2EA]"
        >
          {num}
        </span>
        <div className="space-y-3.5">
          <h2 className="font-heading text-[clamp(1.35rem,2.2vw,1.625rem)] font-extrabold leading-[1.25] text-[#24163A]">
            {title}
          </h2>
          {children}
        </div>
      </div>
    </article>
  );
}

export function CookieClauses() {
  return (
    <section className={`${altBg} py-14 lg:py-16`}>
      <div className={`${wrap} grid gap-8 lg:grid-cols-[260px_1fr] lg:items-start lg:gap-10`}>
        <Reveal>
          <nav
            aria-label="On this page"
            className={`lg:sticky lg:top-28 rounded-[14px] border ${line} bg-white px-2.5 pb-3 pt-2`}
          >
            <h2 className="px-2.5 py-3 text-[13px] font-extrabold uppercase tracking-[0.077em] text-[#4A3A66]">
              On this page
            </h2>
            <ol className="space-y-0.5">
              {tocItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="flex items-start gap-3 rounded-lg px-2.5 py-2 text-[14px] leading-[1.4] text-[#24163A] transition-colors duration-200 hover:bg-[#F6F5F0]"
                  >
                    <span className="w-[22px] shrink-0 font-heading font-extrabold text-[#4A3A66]">{item.num}</span>
                    <span>{item.title}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </Reveal>

        <div className={`rounded-2xl border ${line} bg-white px-6 py-2 sm:px-9`}>
          <PlaceholderClause
            num="01"
            id="clause-01"
            title="What these technologies do"
            placeholder="[Accurate explanation of browser and device storage and similar tools.]"
            rule="Accurate and plain. No unverifiable broad promises."
            isFirst
          />

          <ClauseShell num="02" id="clause-02" title="Categories of technologies">
            <p className="text-[15px] leading-[1.6] text-[#4A4458]">
              These categories explain what different technologies do. Only verified categories appear, with a recorded
              necessity review.
            </p>
            <div className="grid gap-3 md:grid-cols-3 md:items-stretch">
              <div className="space-y-3">
                <div className="rounded-xl border border-dashed border-[#B9B0CF] bg-[#FAF9F4] px-[19px] py-[17px]">
                  <p className="font-heading text-[15px] font-extrabold text-[#24163A]">[Verified category 1]</p>
                  <p className="mt-1.5 text-[13.5px] leading-[1.5] text-[#4A4458]">
                    [Verified definition and necessity review]
                  </p>
                </div>
                <div className="rounded-xl border border-dashed border-[#B9B0CF] bg-[#FAF9F4] px-[19px] py-[17px]">
                  <p className="font-heading text-[15px] font-extrabold text-[#24163A]">[Verified category 2]</p>
                  <p className="mt-1.5 text-[13.5px] leading-[1.5] text-[#4A4458]">
                    [Verified definition and necessity review]
                  </p>
                </div>
              </div>

              <div className="min-h-[204px] overflow-hidden rounded-xl border border-dashed border-[#B9B0CF] bg-[#FAF9F4] md:col-span-2">
                <Photo
                  src="/images/cookie-policy/clause02-tennis-clay-forehand.webp"
                  alt="A tennis player in white kit tracking a forehand on a red clay court"
                  sizes="(min-width: 1024px) 456px, 95vw"
                  imgClassName="object-[50%_22%]"
                  className="h-full min-h-[204px] w-full"
                />
              </div>
            </div>
          </ClauseShell>

          <PlaceholderClause
            num="03"
            id="clause-03"
            title="Purpose examples"
            placeholder="[Description of the actual deployed tags and their processing purposes.]"
            rule="Only actual deployed tags."
          />

          <ClauseShell num="04" id="clause-04" title="Technology inventory">
            <p className="text-[15px] leading-[1.6] text-[#4A4458]">
              The records below list technologies used for the stated purposes. Only entries with a provider, name,
              function, duration and evidence are published.
            </p>
            <div className="grid gap-3 md:grid-cols-2 md:items-stretch">
              <dl className="space-y-1.5 rounded-xl border border-dashed border-[#B9B0CF] bg-[#FAF9F4] px-[19px] py-[17px]">
                {inventoryRows.map((row) => (
                  <div key={row.term} className="grid grid-cols-[90px_1fr] items-baseline gap-2.5">
                    <dt className="text-[12px] font-bold uppercase tracking-[0.033em] text-[#5D5670]">{row.term}</dt>
                    <dd className="font-heading text-[14px] font-semibold text-[#24163A]">{row.detail}</dd>
                  </div>
                ))}
              </dl>

              <div className="min-h-[148px] overflow-hidden rounded-xl border border-dashed border-[#B9B0CF] bg-[#FAF9F4]">
                <Photo
                  src="/images/cookie-policy/clause04-tennis-ready-stance.webp"
                  alt="A tennis player in a white and navy kit watching an approaching ball on hard court"
                  sizes="(min-width: 1024px) 340px, 95vw"
                  imgClassName="object-[50%_25%]"
                  className="h-full min-h-[148px] w-full"
                />
              </div>
            </div>
          </ClauseShell>

          <ClauseShell num="05" id="clause-05" title="Vendors and third parties">
            <p className="text-[15px] leading-[1.6] text-[#4A4458]">
              The actual third parties, their data roles and links, where signed off.
            </p>
            <div className="grid gap-3 md:grid-cols-2 md:items-stretch">
              <dl className="space-y-1.5 rounded-xl border border-dashed border-[#B9B0CF] bg-[#FAF9F4] px-[19px] py-[17px]">
                {vendorRows.map((row) => (
                  <div key={row.term} className="grid grid-cols-[95px_1fr] items-baseline gap-2.5">
                    <dt className="text-[12px] font-bold uppercase tracking-[0.033em] text-[#5D5670]">{row.term}</dt>
                    <dd className="font-heading text-[14px] font-semibold text-[#24163A]">{row.detail}</dd>
                  </div>
                ))}
              </dl>

              <div className="min-h-[108px] overflow-hidden rounded-xl border border-dashed border-[#B9B0CF] bg-[#FAF9F4]">
                <Photo
                  src="/images/cookie-policy/clause05-tennis-grass-volley.webp"
                  alt="A tennis player in white leaning toward the net for a volley on grass"
                  sizes="(min-width: 1024px) 340px, 95vw"
                  imgClassName="object-[50%_25%]"
                  className="h-full min-h-[108px] w-full"
                />
              </div>
            </div>
          </ClauseShell>

          <PlaceholderClause
            num="06"
            id="clause-06"
            title="Retention and lifespan"
            placeholder="[Observed expiration periods and any non-cookie identifiers, if applicable.]"
            rule="Observed values only."
          />

          <PlaceholderClause
            num="07"
            id="clause-07"
            title="Consent and legal bases"
            placeholder="[Jurisdiction-aware approved explanation of consent and legal bases.]"
            rule="No universal claims."
          />

          <ClauseShell num="08" id="preferences" title="How to change your preferences">
            <p className="text-[15.5px] leading-[1.65] text-[#24163A]">
              You can review and update available choices using Cookie Preferences.
            </p>
            <div className={`rounded-[10px] border ${line} bg-white px-[15px] py-[13px]`}>
              <p className="text-[14px] leading-[1.55] text-[#4A4458]">
                The preference control appears here only when the consent tool is connected and tested.
              </p>
            </div>
            <p className="text-[13px] leading-[1.5] text-[#5D5670]">
              <strong className="font-bold text-[#5D5670]">Content rule:</strong> Active control, verified effect, and no
              false deletion claim.
            </p>
          </ClauseShell>

          <PlaceholderClause
            num="09"
            id="clause-09"
            title="Browser controls"
            placeholder="[Accurate supplemental guidance on browser settings.]"
            rule="Supplemental. Not a substitute for the consent tool."
          />

          <PlaceholderClause
            num="10"
            id="clause-10"
            title="Embedded content"
            placeholder="[Disclosure of embedded content and consent-gated activation, where applicable.]"
            rule="Where applicable."
          />

          <PlaceholderClause
            num="11"
            id="clause-11"
            title="Regional differences"
            placeholder="[Approved regional variants only.]"
            rule="No guessed country rules."
          />

          <ClauseShell num="12" id="clause-12" title="Related documents">
            <div className="flex flex-wrap gap-3">
              <Link
                href="/legal/privacy-policy"
                className={`inline-flex items-center rounded-[10px] border ${line} bg-white px-[19px] py-[13px] font-heading text-[15px] font-bold text-[#24163A] underline underline-offset-2 transition-colors duration-200 hover:border-[#4A3A66] hover:text-brand-blue`}
              >
                Privacy Policy
              </Link>
              <Link
                href="/legal/terms"
                className={`inline-flex items-center rounded-[10px] border ${line} bg-white px-[19px] py-[13px] font-heading text-[15px] font-bold text-[#24163A] underline underline-offset-2 transition-colors duration-200 hover:border-[#4A3A66] hover:text-brand-blue`}
              >
                Terms of Use
              </Link>
            </div>
            <p className="text-[13px] text-[#5D5670]">Links appear only where the destination is verified.</p>
          </ClauseShell>

          <PlaceholderClause
            num="13"
            id="clause-13"
            title="Questions and contact"
            placeholder="[Approved privacy-contact route.]"
            rule="Route ownership and response model checked."
          />

          <PlaceholderClause
            num="14"
            id="clause-14"
            title="Version and change log"
            placeholder="[Effective date, change log and operative control.]"
            rule="Populated before release."
          />
        </div>
      </div>
    </section>
  );
}
