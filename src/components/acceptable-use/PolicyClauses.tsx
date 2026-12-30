import Link from "next/link";
import { altBg, line, Photo, wrapBody } from "./shared";

type Clause = {
  num: string;
  id: string;
  title: string;
  tocLabel?: string;
  placeholderLabel?: string;
  placeholder: string;
  rule?: string;
  emergencyNote?: string;
  bottomNote?: string;
  relatedLinks?: { label: string; href: string }[];
  relatedCaption?: string;
  image?: {
    src: string;
    alt: string;
    aspectClass: string;
    offsetClass?: string;
  };
};

const clauses: Clause[] = [
  {
    num: "01",
    id: "clause-01",
    title: "Applicability and precedence",
    placeholder:
      "[Legal-verified definition of the services and users covered. Written order of precedence between this policy, the Terms, customer orders and supplementary policies.]",
    rule: "Contract, product and site differences and jurisdiction caveats stated by Legal.",
    image: {
      src: "/images/acceptable-use/clause01-baseball-swing.webp",
      alt: "A baseball batter in a red jersey and helmet following through on a swing",
      aspectClass: "aspect-[215/184] lg:h-[184px]",
      offsetClass: "lg:mt-[47px]",
    },
  },
  {
    num: "02",
    id: "clause-02",
    title: "Authorized use baseline",
    placeholder: "[Plain-language summary of permitted use, linked to the definite clauses below.]",
    rule: "A summary only. The clauses control.",
  },
  {
    num: "03",
    id: "clause-03",
    title: "Accounts and identities",
    placeholder:
      "[Approved clause on credential sharing, impersonation, roles and organizational responsibility.]",
    rule: "Matches the approved authority model and account terms.",
    image: {
      src: "/images/acceptable-use/clause03-baseball-pitch-throw.webp",
      alt: "A baseball thrower in a white and yellow jersey releasing a ceremonial pitch",
      aspectClass: "aspect-[215/184] lg:h-[184px]",
    },
  },
  {
    num: "04",
    id: "clause-04",
    title: "Security and systems",
    placeholder: "[Approved clause on malware, unauthorized probing, scraping and service disruption.]",
    rule: "Reviewed with the security and responsible-disclosure teams.",
  },
  {
    num: "05",
    id: "clause-05",
    title: "Data and confidentiality",
    placeholder:
      "[Approved clause on unauthorized export, sharing, access and purpose limitation of event records.]",
    rule: "Consistent with the privacy notice and signed data rights.",
    image: {
      src: "/images/acceptable-use/clause05-inline-speed-skater.webp",
      alt: "An inline speed skater in a red racing suit leaning into a fast corner",
      aspectClass: "aspect-[215/184] lg:h-[184px]",
    },
  },
  {
    num: "06",
    id: "clause-06",
    title: "Content and conduct",
    placeholder: "[Legally reviewed clause on fraudulent, unlawful, harmful, harassing or infringing use.]",
    rule: "Legally approved rules and enforcement scope.",
  },
  {
    num: "07",
    id: "clause-07",
    title: "Event operations and safety",
    placeholder:
      "[Approved clause on misrepresenting schedules, approvals, records, safety instructions or official decisions, and the safety-authority boundary.]",
    rule: "Competent authority and role model reviewed.",
    image: {
      src: "/images/acceptable-use/clause07-baseball-pitcher-windup.webp",
      alt: "A baseball pitcher in a cream jersey raising his leg during the windup on the mound",
      aspectClass: "aspect-[215/216] lg:h-[216px]",
    },
  },
  {
    num: "08",
    id: "clause-08",
    title: "Third-party and integration use",
    tocLabel: "Third-party and integration\nuse",
    placeholder: "[Approved clause on integrations, connectors and other parties’ responsibilities.]",
    rule: "Consistent with API terms and third-party limits.",
  },
  {
    num: "09",
    id: "clause-09",
    title: "Reporting concerns",
    emergencyNote:
      "This route is not for emergencies. If anyone is in immediate danger, contact local emergency services first.",
    placeholder:
      "[Verified, monitored reporting path, what to include, and how information is kept to a minimum.]",
    rule: "Verified, monitored channel only. Collect the minimum information.",
    bottomNote:
      "The report link appears here only when the service exists and has been tested. A failed report never shows a false success.",
    image: {
      src: "/images/acceptable-use/clause09-baseball-batter-stride.webp",
      alt: "A baseball batter in a grey uniform lifting his front leg as he prepares to swing",
      aspectClass: "aspect-[215/343] lg:h-[343px]",
      offsetClass: "lg:mt-[47px]",
    },
  },
  {
    num: "10",
    id: "clause-10",
    title: "Enforcement",
    placeholder: "[Description of the actual authority and permitted measures.]",
    rule: "No invented automated moderation.",
  },
  {
    num: "11",
    id: "clause-11",
    title: "Review or appeal",
    placeholder: "[Review or appeal details, if an operating process exists.]",
    rule: "Conditional on a real process and approved wording.",
    image: {
      src: "/images/acceptable-use/clause11-tennis-backhand-focus.webp",
      alt: "A tennis player in a yellow headband focusing forward while preparing a return",
      aspectClass: "aspect-[215/162] lg:h-[162px]",
    },
  },
  {
    num: "12",
    id: "clause-12",
    title: "Changes and version history",
    placeholder: "[Approved version register and notification method, if supported.]",
    rule: "Approved update notice and version register.",
  },
  {
    num: "13",
    id: "clause-13",
    title: "Contact and related policies",
    placeholderLabel: "Approved contact route goes here",
    placeholder: "[Approved contact route]",
    relatedLinks: [
      { label: "Terms of Use", href: "/legal/terms" },
      { label: "Privacy Policy", href: "/legal/privacy-policy" },
      { label: "Security disclosure", href: "/trust/security" },
      { label: "Contact", href: "/contact" },
    ],
    relatedCaption: "Links appear only where the route is approved.",
    image: {
      src: "/images/acceptable-use/clause13-tennis-forehand-hardcourt.webp",
      alt: "A tennis player in an orange shirt hitting a two-handed stroke on a blue hard court",
      aspectClass: "aspect-[215/226] lg:h-[226px]",
      offsetClass: "lg:mt-[47px]",
    },
  },
];

export function PolicyClauses() {
  return (
    <section className={`${altBg} pt-[45px] pb-[45px]`}>
      <div className={`${wrapBody} grid gap-8 lg:grid-cols-[268px_minmax(0,1fr)] lg:items-start lg:gap-[40px]`}>
        <nav
          aria-label="On this page"
          className={`rounded-[14px] border ${line} bg-white px-[9px] pt-[7px] pb-[13px] lg:sticky lg:top-28`}
        >
          <h2 className="px-[10px] py-[13.5px] font-heading text-[13px] font-extrabold uppercase tracking-[0.0769em] text-[#4A3A66]">
            On this page
          </h2>
          <ol className="space-y-[2px]">
            {clauses.map((c) => (
              <li key={c.id}>
                <a
                  href={`#${c.id}`}
                  className="flex items-start gap-[10px] rounded-[8px] px-[10px] py-[9px] text-[14px] leading-[1.4] text-[#24163A] transition-colors duration-200 hover:bg-[#F6F5F0]"
                >
                  <span className="w-[22px] shrink-0 font-extrabold text-[#4A3A66]">{c.num}</span>
                  <span className="whitespace-pre-line">{c.tocLabel ?? c.title}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <article className={`rounded-[16px] border ${line} bg-white px-6 pt-[9px] pb-[20px] sm:px-[37px]`}>
          {clauses.map((c) => (
            <section
              key={c.id}
              id={c.id}
              className="scroll-mt-28 border-t border-[#ECE8E0] pt-[33px] pb-[32px]"
            >
              <div
                className={
                  c.image
                    ? "grid gap-6 lg:grid-cols-[minmax(0,1fr)_215px] lg:items-start lg:gap-[15px]"
                    : ""
                }
              >
                <div className="grid gap-4 lg:grid-cols-[42.39px_1fr] lg:items-start lg:gap-[24px]">
                  <span
                    aria-hidden="true"
                    className="font-heading text-[30px] font-extrabold leading-none tracking-[-0.0333em] text-[#D9D2EA]"
                  >
                    {c.num}
                  </span>

                  <div className="space-y-[14px]">
                    <h2 className="font-heading text-[26px] font-extrabold leading-[1.25] text-[#24163A]">
                      {c.title}
                    </h2>

                    {c.emergencyNote && (
                      <div className="rounded-[12px] border-2 border-[#24163A] bg-[#FAF3D6] px-[20px] py-[18px]">
                        <p className="text-[15px] font-bold leading-[24px] text-[#24163A]">
                          {c.emergencyNote}
                        </p>
                      </div>
                    )}

                    <div className="rounded-[12px] border border-dashed border-[#B9B0CF] bg-[#FAF9F4] px-[19px] py-[17px]">
                      <p className="text-[11px] font-extrabold uppercase leading-normal tracking-[0.0727em] text-[#4A3A66]">
                        {c.placeholderLabel ?? "Legal-approved text goes here"}
                      </p>
                      <p className="mt-[6px] text-[16px] leading-[1.7] text-[#24163A]">{c.placeholder}</p>
                    </div>

                    {c.rule && (
                      <p className="text-[13px] leading-[1.5] text-[#5D5670]">
                        <strong className="font-bold text-[#5D5670]">Content rule:</strong> {c.rule}
                      </p>
                    )}

                    {c.bottomNote && (
                      <div className={`rounded-[10px] border ${line} bg-white px-[15px] pt-[12px] pb-[13.5px]`}>
                        <p className="text-[14px] leading-[21.69px] text-[#4A4458]">{c.bottomNote}</p>
                      </div>
                    )}

                    {c.relatedLinks && (
                      <ul className="flex flex-wrap gap-[12px]">
                        {c.relatedLinks.map((link) => (
                          <li key={link.label}>
                            <Link
                              href={link.href}
                              className={`inline-flex items-center rounded-[10px] border ${line} bg-white px-[19px] py-[13px] text-[15px] font-bold text-[#24163A] underline underline-offset-2 transition-colors duration-200 hover:border-[#4A3A66] hover:text-brand-blue`}
                            >
                              {link.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}

                    {c.relatedCaption && (
                      <p className="text-[13px] leading-normal text-[#5D5670]">{c.relatedCaption}</p>
                    )}
                  </div>
                </div>

                {c.image && (
                  <Photo
                    src={c.image.src}
                    alt={c.image.alt}
                    sizes="(min-width: 1024px) 215px, 95vw"
                    className={`w-full rounded-[10px] ${c.image.aspectClass} ${c.image.offsetClass ?? ""}`}
                  />
                )}
              </div>
            </section>
          ))}
        </article>
      </div>
    </section>
  );
}
