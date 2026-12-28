import { Reveal } from "@/components/ui/Reveal";
import { altBg, line, Photo, wrap } from "./shared";

type Clause = {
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

const clauses: Clause[] = [
  {
    num: "01",
    id: "clause-01",
    title: "Scope of this notice",
    placeholder:
      "[Legal-approved description of the sites, activities, services and audiences this notice covers.]",
    rule: "Exact coverage required. Replace with the approved scope.",
    image: {
      src: "/images/privacy-policy/clause01-volleyball-ready.webp",
      alt: "A volleyball player in a dark navy kit waiting in a ready stance on court",
      imgClassName: "object-[50%_20%]",
    },
  },
  {
    num: "02",
    id: "clause-02",
    title: "Who is responsible for your information?",
    placeholder:
      "[Legal-approved identification of the responsible entity for each processing activity, including Zoiko Tech Inc., a Zoiko Group company, where verified.]",
    rule: "Legal must identify roles per activity. No universal controller role is implied.",
  },
  {
    num: "03",
    id: "clause-03",
    title: "Information collected and where it comes from",
    placeholder: "[Approved classes of information and their actual sources.]",
    rule: "Classes and sources approved by Privacy.",
    image: {
      src: "/images/privacy-policy/clause03-basketball-drive.webp",
      alt: "A basketball player in a yellow and purple jersey dribbling toward the basket",
      imgClassName: "object-[50%_15%]",
    },
  },
  {
    num: "04",
    id: "clause-04",
    title: "How and why information is used",
    placeholder: "[Approved purposes and, where required, the applicable legal basis.]",
    rule: "Grounded in the processing inventory.",
  },
  {
    num: "05",
    id: "clause-05",
    title: "When information is shared",
    placeholder: "[Vetted categories of recipients and the purposes for sharing.]",
    rule: "Actual categories only, matched to the vendor register.",
    image: {
      src: "/images/privacy-policy/clause05-baseball-pitch-finish.webp",
      alt: "A baseball pitcher in a grey uniform following through on a throw from the mound",
      imgClassName: "object-[50%_25%]",
    },
  },
  {
    num: "06",
    id: "clause-06",
    title: "International transfers",
    placeholder: "[Validated destinations and safeguards, if applicable.]",
    rule: "Only with validated safeguards and countries.",
  },
  {
    num: "07",
    id: "clause-07",
    title: "How long information is kept",
    placeholder: "[Approved retention periods or criteria, and recorded exceptions.]",
    rule: "Approved periods or criteria only.",
    image: {
      src: "/images/privacy-policy/clause07-baseball-windup.webp",
      alt: "A baseball pitcher in a grey uniform winding up on the mound before throwing",
      imgClassName: "object-[50%_25%]",
    },
  },
  {
    num: "08",
    id: "clause-08",
    title: "How information is protected",
    placeholder: "[Approved security wording with its evidence reference.]",
    rule: "No generic security claims.",
  },
  {
    num: "09",
    id: "clause-09",
    title: "Children’s information",
    placeholder: "[Validated practices regarding children, or an approved statement of scope.]",
    rule: "Validated practices only.",
    image: {
      src: "/images/privacy-policy/clause09-field-hockey-strike.webp",
      alt: "A field hockey player in a yellow and green uniform preparing to strike the ball on turf",
      imgClassName: "object-[50%_22%]",
    },
  },
  {
    num: "10",
    id: "clause-10",
    title: "Your choices and privacy rights",
    placeholder: "[Region-qualified rights, eligibility conditions and how to exercise them.]",
    rule: "Jurisdiction and eligibility qualifiers. Legal-approved conditional clauses, not client-side filtering.",
  },
  {
    num: "11",
    id: "clause-11",
    title: "Questions or privacy requests",
    placeholder: "[Verified, owned privacy request channel, an accessible fallback and any complaint route.]",
    rule: "Contact route must be actively tested. Collect the minimum data.",
    image: {
      src: "/images/privacy-policy/clause11-field-hockey-run.webp",
      alt: "A field hockey player in a yellow kit running with her stick raised over the ball",
      imgClassName: "object-[50%_20%]",
    },
  },
  {
    num: "12",
    id: "clause-12",
    title: "Changes to this policy",
    placeholder:
      "[Approved change-tracking statement, change summary and link to previous versions where an archive has content.]",
    rule: "Approved change tracking. Material changes show the effective date.",
  },
];

export function PolicyClauses() {
  return (
    <section id="policy-clauses" className={`scroll-mt-24 border-y ${line} bg-white py-14 lg:py-24`}>
      <div className={`${wrap} grid gap-10 lg:grid-cols-[260px_1fr] lg:items-start lg:gap-12`}>
        <Reveal>
          <nav
            aria-label="Policy contents"
            className={`lg:sticky lg:top-28 rounded-[14px] border ${line} ${altBg} px-2.5 pb-3 pt-2`}
          >
            <h2 className="px-2.5 py-3 text-[13px] font-extrabold uppercase tracking-[0.077em] text-[#4A3A66]">
              Contents
            </h2>
            <ol className="space-y-0.5">
              {clauses.map((c) => (
                <li key={c.id}>
                  <a
                    href={`#${c.id}`}
                    className="flex items-start gap-3 rounded-lg px-2.5 py-2 text-[14px] leading-[1.4] text-[#24163A] transition-colors duration-200 hover:bg-white"
                  >
                    <span className="w-[22px] shrink-0 font-heading font-extrabold text-[#4A3A66]">{c.num}</span>
                    <span>{c.title}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </Reveal>

        <div>
          {clauses.map((c) => (
            <article
              key={c.id}
              id={c.id}
              className={`scroll-mt-28 border-t ${line} py-9`}
            >
              <div className="grid gap-6 lg:grid-cols-[50px_1fr] lg:items-start lg:gap-7">
                <span
                  aria-hidden="true"
                  className="font-heading text-[34px] font-extrabold leading-none tracking-[-0.029em] text-[#D9D2EA]"
                >
                  {c.num}
                </span>

                <div className={c.image ? "grid gap-6 lg:grid-cols-[1fr_260px] lg:items-start" : ""}>
                  <div className="space-y-4">
                    <h2 className="font-heading text-[clamp(1.45rem,2.4vw,1.75rem)] font-extrabold leading-[1.25] text-[#24163A]">
                      {c.title}
                    </h2>

                    <div className="rounded-xl border border-dashed border-[#B9B0CF] bg-[#FAF9F4] px-[21px] py-[19px]">
                      <p className="text-[11px] font-extrabold uppercase tracking-[0.073em] text-[#4A3A66]">
                        Legal-approved text goes here
                      </p>
                      <p className="mt-2 text-[16px] leading-[1.7] text-[#24163A]">{c.placeholder}</p>
                    </div>

                    <p className="text-[13px] leading-[1.5] text-[#5D5670]">
                      <strong className="font-bold text-[#5D5670]">Content rule:</strong> {c.rule}
                    </p>
                  </div>

                  {c.image && (
                    <Photo
                      src={c.image.src}
                      alt={c.image.alt}
                      sizes="(min-width: 1024px) 260px, 95vw"
                      imgClassName={c.image.imgClassName}
                      className="aspect-[260/165] w-full rounded-[10px]"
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
