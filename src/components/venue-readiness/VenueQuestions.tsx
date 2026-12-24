"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

interface VenueFaqItem {
  readonly question: string;
  readonly answer: string;
}

const VENUE_FAQS: readonly VenueFaqItem[] = [
  {
    question: "What is Venue Readiness?",
    answer:
      "It is the proposed solution for coordinating event-specific venue preparation: agreed checks, accountable owners, due points, review dependencies and permitted organizer-facing status. Available features depend on release evidence.",
  },
  {
    question: "Who owns the venue checks?",
    answer:
      "Venue operations and assigned check owners own their preparation tasks, while authorized reviewers handle evidence review under local venue procedures.",
  },
  {
    question: "Can a competition organizer read every venue document?",
    answer:
      "No. Access is scoped by organization, role and event so approved status summaries can be shared while internal venue evidence remains restricted.",
  },
  {
    question: "Can it handle an event-day incident?",
    answer:
      "Incident escalation and exception workflows are scoped around accountable owners and documented decisions rather than automated response or live emergency dispatch claims.",
  },
  {
    question: "Does an organizer approve venue safety?",
    answer:
      "No. Organizers retain competition and fixture authority; statutory safety duties and venue-safety approvals remain with authorized venue and safety personnel.",
  },
  {
    question: "Can it work without internet?",
    answer:
      "Offline behavior, sync boundaries and local caching depend on verified release evidence and are not assumed without documented support.",
  },
] as const;

export default function VenueQuestions() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const handleToggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section className="w-full bg-white py-14 text-[#1E1A3B] antialiased sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-11">
          {/* Left Column: Portrait Basketball Image */}
          <div className="lg:col-span-3">
            <div className="relative overflow-hidden rounded-[12px] bg-[#E8E6E0] shadow-[0_10px_28px_rgba(24,20,48,0.08)]">
              <img
                src="/images/venue/4.png"
                alt="Basketball player driving down an indoor court with the ball"
                className="aspect-[3/4.35] h-auto w-full object-cover object-top"
              />
            </div>
          </div>

          {/* Right Column: Heading & Accordion */}
          <div className="lg:col-span-9">
            <h2 className="mb-6 text-[28px] leading-[1.15] font-bold tracking-[-0.02em] text-[#231C46] sm:text-[32px] lg:text-[34px]">
              Questions.
            </h2>

            <div className="divide-y divide-[#E6E2D8] border-b border-[#E6E2D8]">
              {VENUE_FAQS.map((faq, index) => {
                const isOpen = openIndex === index;

                return (
                  <div key={faq.question} className="py-4">
                    <button
                      type="button"
                      onClick={() => handleToggle(index)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 text-left transition-colors hover:text-[#111827] focus:outline-none"
                    >
                      <span className="text-[13.5px] leading-[1.45] font-bold text-[#231C46] sm:text-[14px]">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#8E909E] transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div className="mt-2.5 pr-6 text-[12.5px] leading-[1.6] font-normal text-[#66697D]">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
