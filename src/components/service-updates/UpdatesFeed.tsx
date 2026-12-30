"use client";

import { useState, type FormEvent } from "react";

type UpdateType = "all" | "maintenance" | "change" | "advisory";

type SampleUpdate = {
  type: Exclude<UpdateType, "all">;
  badge: string;
  revision: string;
  title: string;
};

const sampleUpdates: SampleUpdate[] = [
  {
    type: "maintenance",
    badge: "● Planned maintenance",
    revision: "Revision 1",
    title: "[Synthetic sample: planned maintenance title]",
  },
  {
    type: "change",
    badge: "■ Material service change",
    revision: "Revision 2, corrected",
    title: "[Synthetic sample: material service change title]",
  },
  {
    type: "advisory",
    badge: "▲ Operational advisory",
    revision: "Revision 1",
    title: "[Synthetic sample: operational advisory title]",
  },
];

export function UpdatesFeed() {
  const [selected, setSelected] = useState<UpdateType>("all");
  const [applied, setApplied] = useState<UpdateType>("all");

  const visible = applied === "all" ? sampleUpdates : sampleUpdates.filter((u) => u.type === applied);

  function handleApply(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setApplied(selected);
  }

  function handleReset() {
    setSelected("all");
    setApplied("all");
  }

  return (
    <div>
      <form
        onSubmit={handleApply}
        aria-label="Filter updates"
        className="flex flex-wrap items-end gap-[12px] rounded-[16px] border border-[#DEDDD0] bg-white p-[21px]"
      >
        <div className="flex min-w-[220px] flex-1 flex-col gap-[6px]">
          <label htmlFor="update-type-filter" className="text-[14px] font-bold text-[#24163A]">
            Filter by update type
          </label>
          <select
            id="update-type-filter"
            value={selected}
            onChange={(e) => setSelected(e.target.value as UpdateType)}
            className="w-full rounded-[10px] border-2 border-[#24163A] bg-white py-[11.5px] pl-[18px] pr-[30px] text-[16px] font-bold leading-[21px] text-[#24163A] focus:border-[#4A3A66] focus:outline-2 focus:outline-offset-2 focus:outline-[#FDCF24]"
          >
            <option value="all">All approved types</option>
            <option value="maintenance">Planned maintenance</option>
            <option value="change">Material service change</option>
            <option value="advisory">Operational advisory</option>
          </select>
        </div>
        <button
          type="submit"
          className="inline-flex cursor-pointer items-center justify-center rounded-[10px] bg-[#24163A] px-[22px] py-[13.5px] font-heading text-[15.5px] font-bold text-[#F6F5F0] transition-colors duration-200 hover:bg-[#362256]"
        >
          Apply
        </button>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex cursor-pointer items-center justify-center rounded-[10px] border-2 border-[#24163A] bg-white px-[22px] py-[11.5px] font-heading text-[15.5px] font-bold text-[#24163A] transition-colors duration-200 hover:bg-[#F6F5F0]"
        >
          Reset
        </button>
      </form>

      <div className="mt-[48px]">
        <h2 id="chron-h" className="font-heading text-[32px] font-extrabold leading-[1.2] text-[#24163A]">
          Published updates
        </h2>
        <p className="mt-[16px] text-[14px] font-normal text-[#5D5670]">
          Newest first. Entries below are synthetic samples and must never be reused as live notices.
        </p>

        <div className="mt-[16px] space-y-[16px]">
          {visible.map((item) => (
            <article
              key={item.type}
              className="rounded-[16px] border border-dashed border-[#B9B0CF] bg-[#FAF9F4] p-[25px]"
            >
              <div className="flex flex-wrap items-center gap-x-[12px] gap-y-[8px]">
                <span className="inline-flex rounded-full border-2 border-[#24163A] px-[12px] py-[6px] text-[12px] font-extrabold uppercase tracking-[0.0667em] text-[#24163A]">
                  {item.badge}
                </span>
                <time className="text-[13.5px] font-bold text-[#4A4458]">[ISO date, time zone]</time>
                <span className="text-[12px] font-bold text-[#4A3A66]">{item.revision}</span>
              </div>

              <h3 className="mt-[14px] font-heading text-[20px] font-extrabold text-[#24163A] underline underline-offset-2">
                {item.title}
              </h3>

              <p className="mt-[10px] text-[15px] font-normal leading-[1.65] text-[#4A4458]">
                SYNTHETIC SAMPLE, NOT A REAL ZOIKO SPORTS INCIDENT. A planned configuration update is
                <br className="hidden lg:block" /> scheduled for a sample workflow on [date] from [start] to [end] [time
                zone].
              </p>

              <dl className="mt-[14px]">
                <div className="flex flex-wrap items-baseline justify-between gap-[4px] border-t border-[#ECE8E0] pt-[11px] pb-[10px]">
                  <dt className="text-[12px] font-bold uppercase tracking-[0.0417em] text-[#5D5670]">
                    Affected scope
                  </dt>
                  <dd className="text-[14px] font-semibold text-[#24163A]">
                    [verified component and audience]
                  </dd>
                </div>
                <div className="flex flex-wrap items-baseline justify-between gap-[4px] border-t border-[#ECE8E0] pt-[11px] pb-[10px]">
                  <dt className="text-[12px] font-bold uppercase tracking-[0.0417em] text-[#5D5670]">
                    Action required
                  </dt>
                  <dd className="text-[14px] font-semibold text-[#24163A]">[explicit action, or none]</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
