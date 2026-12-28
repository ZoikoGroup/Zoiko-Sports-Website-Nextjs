"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

interface CompFaqItem {
  readonly question: string;
  readonly answer: string;
}

const COMP_FAQS: readonly CompFaqItem[] = [
  {
    question: "What is Competition Operations?",
    answer:
      "A solution pathway describing how competition organizers can align fixture plans, venue dependencies, responsibilities and authorized changes across participating organizations. Current available functions must be confirmed against release evidence.",
  },
  {
    question: "Can venue staff or clubs see every event record?",
    answer:
      "No. Access is scoped by event, organization and role so sensitive records or unrelated workflows are not exposed by default.",
  },
  {
    question: "Can it send updates to officials and clubs?",
    answer:
      "Communication workflows are designed around scoped recipients, explicit status labels (sent, delivered, acknowledged) and release evidence rather than unverified delivery claims.",
  },
  {
    question: "Does it integrate with an existing competition system?",
    answer:
      "Existing schedules, feeds or systems are assessed during scoping and pilot review; no automatic integration or federation relationship is assumed.",
  },
  {
    question: "Is this for live scores or betting?",
    answer:
      "No. Competition Operations focuses on operational coordination, dependencies and recorded change decisions — not live sportsbooks, odds or betting.",
  },
] as const;

export default function CompQuestions() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const handleToggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section className="w-full bg-[#F6F4EF] py-14 text-[#1E1A3B] antialiased sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-11">
          {/* Left Column: Portrait Tennis Image */}
          <div className="lg:col-span-3">
            <div className="relative overflow-hidden rounded-[12px] bg-[#E8E6E0] shadow-[0_10px_28px_rgba(24,20,48,0.08)]">
              <img
                src="/images/comp/4.png"
                alt="Tennis player lunging for a forehand return on grass court"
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
              {COMP_FAQS.map((faq, index) => {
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
