"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Photo } from "./shared";

export function DpaRequestSection() {
  const [organization, setOrganization] = useState("");
  const [email, setEmail] = useState("");
  const [agreement, setAgreement] = useState("");
  const [feedback, setFeedback] = useState<string | null>(null);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!organization.trim() || !email.trim()) {
      setFeedback("Please enter both Organization and Work email before submitting.");
      return;
    }
    setFeedback(
      "DPA request intake is not yet connected to a live service in this release mode, so your request was not sent. No submission has been recorded.",
    );
  }

  return (
    <section
      id="request-dpa"
      className="scroll-mt-28 grid items-end gap-8 lg:grid-cols-[minmax(0,603px)_minmax(0,351px)] lg:gap-[26px]"
    >
      <div className="space-y-[18px]">
        <h2 className="font-heading text-[32px] font-extrabold leading-[1.2] text-[#24163A]">
          How to request or execute
        </h2>
        <p className="text-[16px] font-normal leading-[27.19px] text-[#4A4458]">
          Ask for an authorized copy. We collect only what is needed to route your
          <br className="hidden lg:block" /> request. See the{" "}
          <Link
            href="/legal/privacy-policy"
            className="text-[#24163A] underline underline-offset-2 hover:text-brand-blue"
          >
            Privacy Policy
          </Link>
          .
        </p>

        <form onSubmit={handleSubmit} noValidate className="space-y-[20px]">
          <div className="flex flex-col gap-[6px]">
            <label htmlFor="dpa-organization" className="text-[14.5px] font-bold text-[#24163A]">
              Organization
            </label>
            <span className="text-[14.5px] font-normal text-[#5D5670]">(required)</span>
            <input
              id="dpa-organization"
              name="organization"
              type="text"
              required
              autoComplete="organization"
              value={organization}
              onChange={(e) => {
                setOrganization(e.target.value);
                if (feedback) setFeedback(null);
              }}
              className="h-[72px] w-full rounded-[10px] border-2 border-[#24163A] bg-white px-4 text-[16px] text-[#24163A] transition-colors focus:border-[#4A3A66] focus:outline-2 focus:outline-offset-2 focus:outline-[#FDCF24]"
            />
          </div>

          <div className="flex flex-col gap-[6px]">
            <label htmlFor="dpa-email" className="text-[14.5px] font-bold text-[#24163A]">
              Work email
            </label>
            <span className="text-[14.5px] font-normal text-[#5D5670]">(required)</span>
            <input
              id="dpa-email"
              name="workEmail"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (feedback) setFeedback(null);
              }}
              className="h-[72px] w-full rounded-[10px] border-2 border-[#24163A] bg-white px-4 text-[16px] text-[#24163A] transition-colors focus:border-[#4A3A66] focus:outline-2 focus:outline-offset-2 focus:outline-[#FDCF24]"
            />
          </div>

          <div className="flex flex-col gap-[6px]">
            <label htmlFor="dpa-agreement" className="text-[14.5px] font-bold text-[#24163A]">
              Service or agreement (optional)
            </label>
            <input
              id="dpa-agreement"
              name="agreement"
              type="text"
              value={agreement}
              onChange={(e) => setAgreement(e.target.value)}
              className="h-[72px] w-full rounded-[10px] border-2 border-[#24163A] bg-white px-4 text-[16px] text-[#24163A] transition-colors focus:border-[#4A3A66] focus:outline-2 focus:outline-offset-2 focus:outline-[#FDCF24]"
            />
          </div>

          {feedback && (
            <p
              role="status"
              aria-live="polite"
              className="rounded-[10px] border border-[#B9B0CF] bg-[#FAF9F4] px-4 py-3 text-[14px] leading-[1.55] text-[#24163A]"
            >
              {feedback}
            </p>
          )}

          <button
            type="submit"
            className="inline-flex cursor-pointer items-center justify-center rounded-[10px] bg-[#24163A] px-[22px] py-[13.5px] font-heading text-[15.5px] font-bold text-[#F6F5F0] transition-colors duration-200 hover:bg-[#362256]"
          >
            Send request
          </button>
        </form>

        <p className="text-[14px] font-normal leading-[22.4px] text-[#5D5670]">
          Signing happens in a separate, controlled system. This page has no signature
          <br className="hidden lg:block" /> workflow unless governed execution is approved.
        </p>
      </div>

      <Photo
        src="/images/dpa/request-starting-blocks.webp"
        alt="A sprinter exploding out of the starting blocks on an outdoor running track"
        sizes="(min-width: 1024px) 351px, 95vw"
        className="aspect-[351/462] w-full rounded-[10px] lg:h-[462px] lg:aspect-auto"
      />
    </section>
  );
}
