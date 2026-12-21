"use client";

import Link from "next/link";
import { useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { Lead, line, sectionPad, SectionTitle, wrap } from "./shared";

const filterGroups = [
  { label: "Product area", options: ["Competition Ops", "Venue Ops", "Scheduling", "Integrations"] },
  { label: "Change kind", options: ["Added", "Improved", "Fixed"] },
  { label: "Release period", options: ["Only periods with a published note"] },
  { label: "Audience scope", options: ["League / Organizer", "Venue Operator", "Club & Officials"] },
];

/**
 * No release note is approved today (RN0 withheld), so the archive is deliberately empty:
 * search and filters stay usable, but every query resolves to zero published notes.
 */
const publishedNotes: { title: string; summary: string }[] = [];

export function ChangeArchive() {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<Set<string>>(new Set());

  const toggle = (key: string) =>
    setActive((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });

  const q = query.trim().toLowerCase();
  const results = publishedNotes.filter(
    (n) => !q || n.title.toLowerCase().includes(q) || n.summary.toLowerCase().includes(q),
  );

  return (
    <section className={`border-b ${line} bg-white ${sectionPad}`}>
      <div className={wrap}>
        <Reveal className="max-w-[760px]">
          <SectionTitle>Search and browse the change archive.</SectionTitle>
          <Lead className="mt-3.5">
            Search and every filter query only released, approved titles and summaries — withheld, personalized or
            confidential records are excluded before results or counts are ever computed.
          </Lead>
        </Reveal>

        <Reveal delay={0.1} className="mt-9">
          <label className="relative block max-w-[558px]">
            <span className="sr-only">Search published release notes</span>
            <svg
              aria-hidden
              viewBox="0 0 24 24"
              className="pointer-events-none absolute left-4 top-1/2 h-[17px] w-[17px] -translate-y-1/2 text-[#9C96A8]"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search published release notes..."
              className={`h-[47px] w-full rounded-[10px] border ${line} bg-[#F6F5F0] pl-11 pr-4 text-[14.5px] text-[#24163A] outline-none transition-colors duration-300 placeholder:text-[#9C96A8] focus:border-[#24163A]/50 focus:bg-white`}
            />
          </label>

          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-3">
            {filterGroups.map((g, gi) => (
              <div
                key={g.label}
                role="group"
                aria-label={g.label}
                className={`flex flex-wrap items-center gap-2 ${gi > 0 ? "lg:border-l lg:border-[#DEDAD0] lg:pl-4" : ""}`}
              >
                <span className="mr-1 text-[11px] font-bold uppercase tracking-[0.08em] text-[#9C96A8]">
                  {g.label}
                </span>
                {g.options.map((o) => {
                  const key = `${g.label}:${o}`;
                  const on = active.has(key);
                  return (
                    <button
                      key={o}
                      type="button"
                      aria-pressed={on}
                      onClick={() => toggle(key)}
                      className={`rounded-full border px-3.5 py-[7px] font-heading text-[13px] font-semibold transition-colors duration-300 ${
                        on
                          ? "border-[#24163A] bg-[#24163A] text-[#F6F5F0]"
                          : `${line} bg-[#F6F5F0] text-[#24163A] hover:border-[#24163A]/40 hover:bg-white`
                      }`}
                    >
                      {o}
                    </button>
                  );
                })}
              </div>
            ))}
            <p aria-live="polite" className="text-[12.5px] font-semibold text-[#9C96A8] lg:border-l lg:border-[#DEDAD0] lg:pl-4">
              {results.length} published release notes
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.2} className="mt-5">
          <div className="rounded-2xl border border-dashed border-[#CFCAB8] bg-[#F6F5F0] px-6 py-7 sm:px-8">
            <span className="inline-flex rounded-full bg-[#ECE9E1] px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.06em] text-[#9C96A8]">
              No approved release notes today
            </span>
            <p className="mt-4 max-w-[620px] text-[15.5px] leading-[1.6] text-[#4A4458]">
              No change currently has release evidence, a confirmed rollout scope and Content/Security signoff. An empty,
              honest archive is the deliberate default — no sample release is published as proof of a live capability.
            </p>
            <p className="mt-4 max-w-[620px] text-[13.5px] leading-[1.6] text-[#9C96A8]">
              Checking on an outage or ongoing incident instead? Visit{" "}
              <Link href="/status" className="font-bold text-[#24163A] underline underline-offset-2 hover:text-brand-blue">
                System Status
              </Link>{" "}
              or{" "}
              <Link
                href="/integrations/api-status"
                className="font-bold text-[#24163A] underline underline-offset-2 hover:text-brand-blue"
              >
                API Status
              </Link>{" "}
              — this archive never substitutes for live monitoring.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
