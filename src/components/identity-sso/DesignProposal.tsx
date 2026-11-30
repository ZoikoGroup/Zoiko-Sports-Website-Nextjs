import { Reveal } from "@/components/ui/Reveal";
import { cream, Label, Lead, line, Photo, sectionPad, wrap } from "./shared";

const focus = [
  "Treating authentication and authorization as two independently evaluated checks",
  "Keeping acting organization and event context explicit, with deliberate switching",
  "Scoping identity requirements without collecting credentials, certificates or directories",
  "Defining revocation, session invalidation and account lifecycle before anything operates",
];

export function DesignProposal() {
  return (
    <section className={`bg-white ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[770px]">
          <h2 className="text-[clamp(1.6rem,2.6vw,2rem)] font-bold leading-[1.2] tracking-tight text-ink">
            A design proposal, not a published capability.
          </h2>
          <Lead className="mt-4">
            No certified identity provider, tested federation protocol or live SSO login exists today. The public page
            is not evidence that Zoiko Sports offers an Identity &amp; SSO product. The content below explains how a
            scoped assessment could work; it is not a login console, connector catalog or security certification.
          </Lead>
        </Reveal>

        <div className="mt-8 grid md:grid-cols-2">
          <Reveal className={`${cream} rounded-xl border ${line} px-6 py-6`}>
            <Label>Initial operating focus</Label>
            <ul className="mt-3">
              {focus.map((f) => (
                <li
                  key={f}
                  className={`border-t ${line} py-3.5 text-[14px] font-medium leading-[1.45] text-ink transition-colors duration-300 hover:text-brand-blue`}
                >
                  {f}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1} className="min-h-[240px]">
            <Photo
              src="/images/sso/proposal-hurdler.webp"
              alt="A hurdler stretched out mid-air over a hurdle on a red running track"
              sizes="(min-width: 768px) 620px, 92vw"
              className={`h-full min-h-[240px] w-full border ${line}`}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
