"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

interface OverviewFaqItem {
  readonly question: string;
  readonly answer: string;
}

const OVERVIEW_FAQS: readonly OverviewFaqItem[] = [
  {
    question: "What is Zoiko Sports Solutions?",
    answer:
      "An overview of operational challenges that arise when competition organizers, venues and clubs prepare and deliver an event together. It helps identify an appropriate coordination workflow. Individual product features and release status are described separately.",
  },
  {
    question: "Does every organization see the same records?",
    answer:
      "No. Access is scoped by event, organization and role so participating organizations exchange approved, scoped facts rather than pooling all records by default.",
  },
  {
    question: "Can Zoiko Sports connect to existing systems?",
    answer:
      "Integration and data-exchange options are assessed per scoping and pilot review; automatic synchronization or external system connectivity is not assumed.",
  },
  {
    question: "Can I use it for multiple events?",
    answer:
      "Multi-event and multi-sport scoping depends on governance, role boundaries and evidence gates; no automatic combination or blanket support is claimed.",
  },
  {
    question: "How do I get started?",
    answer:
      "Start with a coordination discussion outlining the event, venue, participants and handoffs so fit, boundaries and scope can be reviewed in writing.",
  },
] as const;

export default function OverviewQuestions() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const handleToggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section className="w-full bg-[#F6F4EF] py-14 text-[#1E1A3B] antialiased sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-11">
          {/* Left Column: Portrait Volleyball Image */}
          <div className="lg:col-span-3">
            <div className="relative overflow-hidden rounded-[12px] bg-[#E8E6E0] shadow-[0_10px_28px_rgba(24,20,48,0.08)]">
              <img
                src="/images/overview/3.png"
                alt="Volleyball player in a ready stance on an indoor court"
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
              {OVERVIEW_FAQS.map((faq, index) => {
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
