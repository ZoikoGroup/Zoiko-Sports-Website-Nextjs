import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { divider, Lead, sectionPad, SectionTitle, wrap } from "./shared";

const questions = [
  {
    q: "Is there a public incident or status page?",
    a: "Not yet. System Status publishes only once a live, owned monitoring service exists.",
  },
  {
    q: "What should I do to report a suspected issue?",
    a: "Route it through the monitored contact path; no guaranteed response time is published.",
  },
  {
    q: "Does Security cover service uptime?",
    a: "No. Reliability and System Status are separate, reserved destinations — this page never borrows their claims.",
  },
  {
    q: "Can incident details be shared publicly?",
    a: "Only what Security and Legal approve for disclosure; no raw details are published by default.",
  },
];

export function IncidentBoundary() {
  return (
    <section className={`bg-white ${divider} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[780px]">
          <SectionTitle className="max-w-[640px]">Incident questions and the reliability boundary.</SectionTitle>
          <Lead className="mt-4">
            Security is distinct from service uptime. Neither borrows the other&apos;s claims, and neither shows a
            status that monitoring doesn&apos;t yet support.
          </Lead>
        </Reveal>

        <RevealGroup className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
          {questions.map((x) => (
            <RevealItem key={x.q} className="border-t-2 border-[#24173f] pt-5">
              <h3 className="font-heading text-[14.5px] font-semibold leading-snug text-ink">{x.q}</h3>
              <p className="mt-2 text-[13.5px] leading-[1.6] text-ink-muted">{x.a}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
