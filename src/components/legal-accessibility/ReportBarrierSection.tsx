"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { pageBg, Photo, wrapWide } from "./shared";

export function ReportBarrierSection() {
  const [pageOrTask, setPageOrTask] = useState("");
  const [issue, setIssue] = useState("");
  const [replyDetails, setReplyDetails] = useState("");
  const [feedback, setFeedback] = useState<string | null>(null);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!pageOrTask.trim() || !issue.trim()) {
      setFeedback("Please fill in both Page or task and Issue before submitting.");
      return;
    }
    setFeedback(
      "Barrier reporting is not yet connected to a live intake service, so your report was not sent. No submission has been recorded.",
    );
  }

  return (
    <section id="report-barrier" className={`scroll-mt-28 ${pageBg} py-[28px]`}>
      <div
        className={`${wrapWide} grid items-end gap-10 lg:grid-cols-[minmax(0,740px)_minmax(0,447px)] lg:gap-[53px]`}
      >
        <div className="space-y-[28px]">
          <h2 className="font-heading text-[32px] font-extrabold leading-[1.2] text-[#24163A]">
            Report a barrier
          </h2>

          <form onSubmit={handleSubmit} noValidate className="space-y-[28px]">
            <div className="flex flex-col gap-[6px]">
              <label htmlFor="barrier-page-or-task" className="text-[14.5px] font-bold text-[#24163A]">
                Page or task
              </label>
              <span className="text-[14.5px] font-normal text-[#5D5670]">(required)</span>
              <input
                id="barrier-page-or-task"
                name="pageOrTask"
                type="text"
                required
                aria-describedby="barrier-page-or-task-help"
                value={pageOrTask}
                onChange={(e) => {
                  setPageOrTask(e.target.value);
                  if (feedback) setFeedback(null);
                }}
                className="h-[72px] w-full rounded-[10px] border-2 border-[#24163A] bg-white px-4 text-[16px] text-[#24163A] transition-colors focus:border-[#4A3A66] focus:outline-2 focus:outline-offset-2 focus:outline-[#FDCF24]"
              />
              <p id="barrier-page-or-task-help" className="text-[13.5px] font-normal text-[#4A4458]">
                For example, the page address or the task you were trying to do.
              </p>
            </div>

            <div className="flex flex-col gap-[6px]">
              <label htmlFor="barrier-issue" className="text-[14.5px] font-bold text-[#24163A]">
                Issue
              </label>
              <span className="text-[14.5px] font-normal text-[#5D5670]">(required)</span>
              <textarea
                id="barrier-issue"
                name="issue"
                required
                value={issue}
                onChange={(e) => {
                  setIssue(e.target.value);
                  if (feedback) setFeedback(null);
                }}
                className="h-[154px] w-full resize-y rounded-[10px] border-2 border-[#24163A] bg-white p-4 text-[16px] text-[#24163A] transition-colors focus:border-[#4A3A66] focus:outline-2 focus:outline-offset-2 focus:outline-[#FDCF24]"
              />
            </div>

            <div className="flex flex-col gap-[6px]">
              <label htmlFor="barrier-reply" className="text-[14.5px] font-bold text-[#24163A]">
                Optional reply details
              </label>
              <input
                id="barrier-reply"
                name="replyDetails"
                type="text"
                aria-describedby="barrier-reply-help"
                value={replyDetails}
                onChange={(e) => setReplyDetails(e.target.value)}
                className="h-[72px] w-full rounded-[10px] border-2 border-[#24163A] bg-white px-4 text-[16px] text-[#24163A] transition-colors focus:border-[#4A3A66] focus:outline-2 focus:outline-offset-2 focus:outline-[#FDCF24]"
              />
              <p id="barrier-reply-help" className="text-[13.5px] font-normal text-[#4A4458]">
                Add an email or phone number only if you want a reply. Leave it blank to report anonymously, where
                supported.
              </p>
            </div>

            <p className="text-[13.5px] font-normal leading-[21.6px] text-[#4A4458]">
              We keep only what is needed to look into the barrier. Read how we handle it in the{" "}
              <Link
                href="/legal/privacy-policy"
                className="text-[#24163A] underline underline-offset-2 hover:text-brand-blue"
              >
                Privacy Policy
              </Link>
              .
            </p>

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
              Send report
            </button>
          </form>
        </div>

        <Photo
          src="/images/legal-accessibility/report-sprinter-start.webp"
          alt="A track sprinter leaning forward into a launch stance against a textured wall"
          sizes="(min-width: 1024px) 447px, 95vw"
          className="aspect-[447/571] w-full rounded-[10px] lg:h-[571px] lg:aspect-auto"
        />
      </div>
    </section>
  );
}
