import { Reveal } from "@/components/ui/Reveal";
import { altBg, line, Photo, wrap } from "./shared";

type TermClause = {
  num: string;
  id: string;
  title: string;
  placeholder: string;
  rule: string;
  image?: {
    src: string;
    alt: string;
    imgClassName?: string;
  };
};

const clauses: TermClause[] = [
  {
    num: "01",
    id: "clause-01",
    title: "Introduction",
    placeholder: "[Approved plain-language summary. It does not override the binding terms.]",
    rule: "A summary only. Binding terms control.",
    image: {
      src: "/images/terms/clause01-speed-skater-sprint.webp",
      alt: "A speed skater in a dark navy and blue suit sprinting on ice",
      imgClassName: "object-[50%_20%]",
    },
  },
  {
    num: "02",
    id: "clause-02",
    title: "Acceptance and applicability",
    placeholder: "[Counsel-authored conditions of acceptance and applicability.]",
    rule: "No fabricated clickwrap.",
  },
  {
    num: "03",
    id: "clause-03",
    title: "Eligibility and accounts",
    placeholder: "[Counsel-authored eligibility and account conditions, only if applicable to the governed service.]",
    rule: "Include only if it applies to the service.",
    image: {
      src: "/images/terms/clause03-table-tennis-ready.webp",
      alt: "A table tennis player in a pink shirt preparing to return the ball",
      imgClassName: "object-[50%_20%]",
    },
  },
  {
    num: "04",
    id: "clause-04",
    title: "Permitted and prohibited use",
    placeholder:
      "[Counsel-authored use conditions, with their relation to the Acceptable Use Policy and service boundaries.]",
    rule: "Counsel-authored only.",
  },
  {
    num: "05",
    id: "clause-05",
    title: "User-submitted materials",
    placeholder: "[Approved rights clause for materials users submit.]",
    rule: "Only where a submission model is implemented.",
    image: {
      src: "/images/terms/clause05-football-midair-volley.webp",
      alt: "A footballer jumping high in the air to control a football on a grass pitch",
      imgClassName: "object-[50%_25%]",
    },
  },
  {
    num: "06",
    id: "clause-06",
    title: "Intellectual property and site content",
    placeholder: "[Legally confirmed owner, license and restrictions.]",
    rule: "Owner and license confirmed by Legal.",
  },
  {
    num: "07",
    id: "clause-07",
    title: "External services",
    placeholder: "[Accurate description of third-party roles.]",
    rule: "No ungrounded promises.",
    image: {
      src: "/images/terms/clause07-golf-swing-finish.webp",
      alt: "A golfer in a red shirt completing a swing on the course",
      imgClassName: "object-[50%_18%]",
    },
  },
  {
    num: "08",
    id: "clause-08",
    title: "Service changes and availability",
    placeholder: "[Approved statement on service changes and availability.]",
    rule: "No uptime warranties without a service contract.",
  },
  {
    num: "09",
    id: "clause-09",
    title: "Suspension and termination",
    placeholder: "[Approved, jurisdiction-aware suspension and termination text.]",
    rule: "Reviewable. Jurisdiction-aware if approved.",
    image: {
      src: "/images/terms/clause09-baseball-base-run.webp",
      alt: "A baseball player in a red jersey sprinting down the baseline",
      imgClassName: "object-[50%_15%]",
    },
  },
  {
    num: "10",
    id: "clause-10",
    title: "Disclaimers and liability",
    placeholder: "[Counsel-approved disclaimers and limits of liability.]",
    rule: "Counsel-approved text only. Never default boilerplate.",
  },
  {
    num: "11",
    id: "clause-11",
    title: "Governing law and disputes",
    placeholder: "[Approved governing law and dispute terms, with jurisdiction-level review.]",
    rule: "Shown only after explicit jurisdiction-level review.",
    image: {
      src: "/images/terms/clause11-baseball-pitch-overhead.webp",
      alt: "Overhead view of a baseball pitcher winding up on the pitcher’s mound",
      imgClassName: "object-[50%_25%]",
    },
  },
  {
    num: "12",
    id: "clause-12",
    title: "Changes to these terms",
    placeholder: "[Legally validated notice mechanism for changes.]",
    rule: "A validated notice mechanism is required.",
  },
  {
    num: "13",
    id: "clause-13",
    title: "Contact",
    placeholder: "[Valid, monitored contact route.]",
    rule: "A monitored contact route is required.",
    image: {
      src: "/images/terms/clause13-discus-spin-release.webp",
      alt: "An athlete spinning in a throwing circle to release a discus",
      imgClassName: "object-[50%_25%]",
    },
  },
];

export function TermsClauses() {
  return (
    <section id="terms-clauses" className={`scroll-mt-24 ${altBg} pb-16 pt-4 lg:pb-24`}>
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
              {clauses.map((c) => (
                <li key={c.id}>
                  <a
                    href={`#${c.id}`}
                    className="flex items-start gap-3 rounded-lg px-2.5 py-2 text-[14px] leading-[1.4] text-[#24163A] transition-colors duration-200 hover:bg-[#F6F5F0]"
                  >
                    <span className="w-[22px] shrink-0 font-heading font-extrabold text-[#4A3A66]">{c.num}</span>
                    <span>{c.title}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </Reveal>

        <div className={`rounded-2xl border ${line} bg-white px-6 py-2 sm:px-9`}>
          {clauses.map((c, i) => (
            <article
              key={c.id}
              id={c.id}
              className={`scroll-mt-28 py-8 ${i > 0 ? "border-t border-[#ECE8E0]" : ""}`}
            >
              <div className="grid gap-5 lg:grid-cols-[44px_1fr] lg:items-start lg:gap-6">
                <span
                  aria-hidden="true"
                  className="font-heading text-[30px] font-extrabold leading-none tracking-[-0.033em] text-[#D9D2EA]"
                >
                  {c.num}
                </span>

                <div className={c.image ? "grid gap-6 lg:grid-cols-[1fr_218px] lg:items-start" : ""}>
                  <div className="space-y-3.5">
                    <h2 className="font-heading text-[clamp(1.35rem,2.2vw,1.625rem)] font-extrabold leading-[1.25] text-[#24163A]">
                      {c.title}
                    </h2>

                    <div className="rounded-xl border border-dashed border-[#B9B0CF] bg-[#FAF9F4] px-[19px] py-[17px]">
                      <p className="text-[11px] font-extrabold uppercase tracking-[0.073em] text-[#4A3A66]">
                        Legal-approved text goes here
                      </p>
                      <p className="mt-1.5 text-[16px] leading-[1.7] text-[#24163A]">{c.placeholder}</p>
                    </div>

                    <p className="text-[13px] leading-[1.5] text-[#5D5670]">
                      <strong className="font-bold text-[#5D5670]">Content rule:</strong> {c.rule}
                    </p>
                  </div>

                  {c.image && (
                    <Photo
                      src={c.image.src}
                      alt={c.image.alt}
                      sizes="(min-width: 1024px) 218px, 95vw"
                      imgClassName={c.image.imgClassName}
                      className="aspect-[218/160] w-full rounded-[10px]"
                    />
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
