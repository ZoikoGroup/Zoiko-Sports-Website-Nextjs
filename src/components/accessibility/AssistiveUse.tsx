import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { divider, Label, Lead, line, Photo, sectionPad, SectionTitle, wrap } from "./shared";

const requirements = [
  {
    title: "Keyboard navigation",
    text: "Every interactive element is designed to be reachable and operable without a mouse, including menus and dialogs.",
  },
  {
    title: "Screen readers",
    text: "Semantic headings, landmarks and labels are a design requirement across pages and components.",
  },
  {
    title: "Zoom & reflow",
    text: "Content, controls and reporting routes are designed to work at 200–400% zoom without horizontal scrolling.",
  },
];

export function AssistiveUse() {
  return (
    <section className={`bg-white ${divider} ${sectionPad}`}>
      <div className={`${wrap} grid gap-10 lg:grid-cols-[1fr_292px] lg:gap-6`}>
        <div>
          <Reveal className="max-w-[780px]">
            <SectionTitle>Keyboard and assistive-technology use.</SectionTitle>
            <Lead className="mt-4">
              These are design requirements the site is built against. Each is treated as validated only once confirmed
              against a specific release, build and assistive-technology version — not assumed from intent.
            </Lead>
          </Reveal>

          <RevealGroup className="mt-9 grid gap-6 md:grid-cols-3">
            {requirements.map((r) => (
              <RevealItem
                key={r.title}
                className={`flex h-full flex-col rounded-xl border ${line} bg-white px-6 py-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-24px_rgba(29,20,51,0.35)]`}
              >
                <h3 className="font-heading text-[15px] font-semibold text-ink">{r.title}</h3>
                <p className="mt-2.5 flex-1 text-[13.5px] leading-[1.6] text-ink-muted">{r.text}</p>
                <Label className="mt-4 text-[10px]">Validated per release build</Label>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>

        <Reveal delay={0.15} className="mx-auto w-full max-w-[292px] lg:mx-0">
          <Photo
            src="/images/accessibility/keyboard-tennis-serve.webp"
            alt="A tennis player in a navy dress reaching up to serve on a clay court"
            sizes="292px"
            className="aspect-[291/313] w-full"
          />
        </Reveal>
      </div>
    </section>
  );
}
