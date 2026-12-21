import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { altBg, Lead, line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

const audiences = [
  {
    title: "League / competition organizer",
    question: "Was a similar cross-organization coordination problem actually verified?",
    note: "Public approved filters, provenance and shared pilot CTA.",
  },
  {
    title: "Club & team operations",
    question: "Were permissions and acknowledgment roles similar to ours?",
    note: "Approved detail only — no participant identifiers or cross-org records.",
  },
  {
    title: "Venue operator",
    question: "What venue coordination practice was approved, without an implied safety promise?",
    note: "Context and human decision boundaries shown prominently.",
  },
];

export function Audiences() {
  return (
    <section className={`border-b ${line} ${altBg} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[760px]">
          <SectionTitle>Built to answer one question per audience.</SectionTitle>
          <Lead className="mt-3.5">
            Each reader is assessing whether a verified case resembles their own situation — not browsing a brand
            gallery.
          </Lead>
        </Reveal>

        <RevealGroup className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {audiences.map((a) => (
            <RevealItem
              key={a.title}
              className={`flex h-full flex-col rounded-[14px] border ${line} bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-24px_rgba(29,20,51,0.35)]`}
            >
              <h3 className="font-heading text-[16px] font-bold leading-[1.4] text-[#24163A]">{a.title}</h3>
              <p className="mt-2.5 flex-1 text-[14px] leading-[1.6] text-ink-muted">{a.question}</p>
              <p className="mt-4 text-[12.5px] leading-[1.55] text-[#9C96A8]">{a.note}</p>
            </RevealItem>
          ))}

          <RevealItem className="min-h-[226px]">
            <Photo
              src="/images/customer-stories/audiences-field-hockey-drive-blue-kit.webp"
              alt="A field hockey player in a light blue and white kit driving the ball on a grass pitch"
              sizes="(min-width: 1024px) 292px, (min-width: 640px) 45vw, 95vw"
              imgClassName="object-[50%_30%]"
              className={`h-full min-h-[226px] w-full border ${line}`}
            />
          </RevealItem>
        </RevealGroup>
      </div>
    </section>
  );
}
