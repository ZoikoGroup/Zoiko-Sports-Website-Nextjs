import { Fragment } from "react";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { cream, divider, Lead, line, Photo, sectionPad, SectionTitle, StatusPill, wrap } from "./shared";

const chain = ["Organization", "Event", "Role", "Record", "Action", "Decision"];

const principles = [
  {
    title: "Scoped by design",
    text: "Sharing is scoped to organization, role and event responsibility — never a blanket account-wide view.",
  },
  {
    title: "Minimized by default",
    text: "A pilot inquiry collects only its 14 qualification fields — never medical, athlete, credential or identity data.",
  },
  {
    title: "Evidence before assertion",
    text: "A category, purpose or retention period is published only once it is backed by policy or contract.",
  },
  {
    title: "Joint records stay stewarded",
    text: "A record contributed by more than one organization keeps a named steward and written scope — never an assumed default.",
  },
  {
    title: "Human authority preserved",
    text: "Venue, safety and competition decisions stay with authorized people — a record or acknowledgment is never itself an approval.",
  },
];

const questions = [
  {
    title: "Information categories",
    status: "Under review",
    text: "What kinds of information a pilot inquiry or operational record might include.",
  },
  {
    title: "Purpose & permitted use",
    text: "Why information is requested, and how pilot inquiries differ from operational records.",
  },
  {
    title: "Organization & event boundary",
    text: "How access is scoped by organization, event, role, record and action.",
  },
  {
    title: "Location & transfers",
    status: "Not published",
    text: "Where information is processed, and what transfer safeguards apply.",
  },
  {
    title: "Retention, export & deletion",
    status: "Not published",
    text: "How long information is kept, and how export or deletion requests are handled.",
  },
  {
    title: "Joint-record stewardship",
    status: "Under review",
    text: "Who owns a record contributed by more than one organization.",
  },
];

export function AccessBoundary() {
  return (
    <section className={`bg-white ${divider} ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[780px]">
          <SectionTitle className="max-w-[760px]">
            Access follows organization, role and event — never the platform alone.
          </SectionTitle>
          <Lead className="mt-4">
            Every request is considered against organization, event, role, record and action before anything is shown
            or changed. A notice acknowledgment proves awareness; it does not by itself authorize a cross-organization
            view.
          </Lead>
        </Reveal>

        <Reveal delay={0.1} className={`mt-9 rounded-xl border ${line} ${cream} px-5 py-7 sm:px-7`}>
          <ol className="flex flex-wrap items-center gap-x-2 gap-y-3" aria-label="Access evaluation order">
            {chain.map((step, i) => (
              <Fragment key={step}>
                <li className={`rounded-full border ${line} bg-white px-4 py-2 font-heading text-[13px] font-semibold text-ink transition-colors duration-300 hover:border-brand-yellow`}>
                  {step}
                </li>
                {i < chain.length - 1 && (
                  <li aria-hidden className="text-[13px] text-ink/35">
                    →
                  </li>
                )}
              </Fragment>
            ))}
          </ol>
        </Reveal>

        <RevealGroup className="mt-8 grid gap-1 sm:grid-cols-2 lg:grid-cols-5">
          {principles.map((p) => (
            <RevealItem
              key={p.title}
              className="h-full border border-t-2 border-brand-yellow/70 border-t-brand-yellow bg-white px-5 py-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-24px_rgba(29,20,51,0.35)]"
            >
              <h3 className="font-heading text-[14.5px] font-semibold text-ink">{p.title}</h3>
              <p className="mt-2 text-[13px] leading-[1.6] text-ink-muted">{p.text}</p>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal className="mt-14">
          <h3 className="text-[clamp(1.2rem,1.8vw,1.4rem)] font-bold tracking-tight text-ink">
            Seven questions a privacy review usually covers.
          </h3>
        </Reveal>

        <div className="mt-6 grid gap-5 lg:grid-cols-[1fr_484px]">
          <RevealGroup className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {questions.map((q) => (
              <RevealItem
                key={q.title}
                className={`flex h-full flex-col rounded-xl border ${line} ${cream} px-6 py-7 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_18px_40px_-24px_rgba(29,20,51,0.35)]`}
              >
                <div className="flex items-start justify-between gap-3">
                  <h4 className="font-heading text-[15.5px] font-semibold leading-snug text-ink">{q.title}</h4>
                  {q.status && <StatusPill>{q.status}</StatusPill>}
                </div>
                <p className="mt-2.5 text-[14px] leading-[1.6] text-ink-muted">{q.text}</p>
              </RevealItem>
            ))}
          </RevealGroup>

          <Reveal delay={0.2} className="min-h-[320px]">
            <Photo
              src="/images/privacy/questions-tennis-forehand.webp"
              alt="A tennis player in a lilac shirt and headband stretching wide to play a forehand"
              sizes="(min-width: 1024px) 484px, 95vw"
              className="h-full min-h-[320px] w-full"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
