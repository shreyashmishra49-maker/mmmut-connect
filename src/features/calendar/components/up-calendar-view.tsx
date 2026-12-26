"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Grid3X3, Calendar as CalIcon } from "lucide-react";
import {
  UP_CALENDAR_2027,
  UP_CALENDAR_2027_FOOTNOTE,
  UP_CALENDAR_2027_SOURCE,
  type UpCalendarMonth,
  type UpHolidayKind,
} from "@/features/calendar/up-calendar-2027";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;

const CELL_STYLES: Record<UpHolidayKind, string> = {
  public: "bg-[#d9ebf7]",
  restricted: "bg-[#eceff1]",
  state_office: "bg-[#e0ede2]",
  bank: "bg-[#f6e6d4]",
};

const DAY_TEXT_STYLES: Record<UpHolidayKind, string> = {
  public: "text-[#2a6fa3]",
  restricted: "text-[#374151]",
  state_office: "text-[#2e6b3f]",
  bank: "text-[#8a5a2b]",
};

function MonthCard({ month }: { month: UpCalendarMonth }) {
  const holidayByDay = new Map(month.holidays.map((h) => [h.day, h]));
  const leadingBlanks = Array.from({ length: month.startWeekday }, (_, i) => i);
  const days = Array.from({ length: month.daysInMonth }, (_, i) => i + 1);

  return (
    <article className="overflow-hidden rounded-2xl border border-[#2c5e68]/40 bg-[#fdfcf8] shadow-sm">
      <div className="h-1.5 w-full bg-[#2c5e68]" />

      <div className="p-5 sm:p-8">
        {/* Eyebrow + Month Title */}
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p className="text-[11px] font-bold tracking-[0.14em] text-[#2c5e68] uppercase">
            Uttar Pradesh · {month.year}
          </p>
          <span className="rounded-full border border-[#2c5e68]/30 bg-[#eef5f6] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#2c5e68]">
            {month.pageLabel}
          </span>
        </div>

        <h2 className="mt-2 text-center text-3xl font-bold tracking-tight text-[#a85842] sm:text-4xl">
          {month.monthName} {month.year}
        </h2>

        {/* Weekday Headers */}
        <div className="mt-6 grid grid-cols-7 text-center text-xs font-bold tracking-wide sm:text-sm">
          {WEEKDAYS.map((wd, idx) => (
            <div
              key={wd}
              className={`pb-2.5 ${idx === 0 ? "text-[#b85450]" : "text-[#374151]"}`}
            >
              {wd}
            </div>
          ))}
        </div>

        {/* 7-Column Calendar Grid */}
        <div className="grid grid-cols-7 border-t border-l border-[#d4d4cf]">
          {leadingBlanks.map((blank) => (
            <div
              key={`blank-${month.index}-${blank}`}
              className="min-h-[68px] border-r border-b border-transparent bg-[#fdfcf8] sm:min-h-[92px]"
            />
          ))}

          {days.map((day) => {
            const weekday = (month.startWeekday + day - 1) % 7;
            const isSunday = weekday === 0;
            const holiday = holidayByDay.get(day);

            const bgClass = holiday ? CELL_STYLES[holiday.kind] : "bg-white";
            const numColor = holiday
              ? holiday.kind === "public" && !isSunday
                ? DAY_TEXT_STYLES.public
                : isSunday
                  ? "text-[#b85450]"
                  : DAY_TEXT_STYLES[holiday.kind]
              : isSunday
                ? "text-[#b85450]"
                : "text-[#1f2937]";

            return (
              <div
                key={day}
                className={`min-h-[68px] border-r border-b border-[#d4d4cf] p-1.5 sm:min-h-[92px] sm:p-2.5 ${bgClass}`}
              >
                <p
                  className={`text-sm font-bold leading-none sm:text-lg ${numColor}`}
                >
                  {day}
                </p>
                {holiday ? (
                  <p className="mt-1.5 text-[9px] leading-tight font-medium text-[#374151] sm:text-[11px]">
                    {holiday.name}
                  </p>
                ) : null}
              </div>
            );
          })}
        </div>

        {/* Holidays & Important Dates 2-Column Summary */}
        <div className="mt-8">
          <h3 className="text-xs font-bold tracking-wider text-[#7c3f2e] uppercase sm:text-sm">
            Holidays &amp; Important Dates
          </h3>
          <ul className="mt-3 grid gap-x-8 gap-y-1.5 text-xs text-[#374151] sm:grid-cols-2">
            {month.holidays.map((h) => (
              <li key={`${month.index}-${h.day}-${h.name}`}>
                <span className="font-mono font-bold text-[#1f2937]">
                  {String(h.day).padStart(2, "0")}
                </span>{" "}
                <span className="font-medium text-[#1f2937]">{h.name}</span>{" "}
                <span className="text-[#6b7280]">— {h.label}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Footnote matching PDF */}
        <div className="mt-8 border-t border-[#e2e2dd] pt-3 text-[10px] leading-relaxed text-[#6b7280] sm:text-[11px]">
          <p>{UP_CALENDAR_2027_FOOTNOTE}</p>
          <p>{UP_CALENDAR_2027_SOURCE}</p>
        </div>
      </div>
    </article>
  );
}

export function UpCalendarView() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [showAll, setShowAll] = useState(false);

  const currentMonth = UP_CALENDAR_2027[selectedIndex];

  const handlePrev = () => {
    setShowAll(false);
    setSelectedIndex((prev) => (prev === 0 ? 11 : prev - 1));
  };

  const handleNext = () => {
    setShowAll(false);
    setSelectedIndex((prev) => (prev === 11 ? 0 : prev + 1));
  };

  return (
    <div className="space-y-5">
      {/* Controls Bar: Month Tabs + Prev/Next + All 12 Months Toggle */}
      <div className="rounded-2xl border border-[#e5e7eb] bg-white p-4 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous month"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#c3cad0] bg-white text-[#102a43] transition hover:bg-[#f3f4f6]"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <span className="min-w-[140px] text-center text-sm font-bold text-[#102a43]">
              {showAll
                ? "All 12 Months · 2027"
                : `${currentMonth.monthName} ${currentMonth.year}`}
            </span>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next month"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#c3cad0] bg-white text-[#102a43] transition hover:bg-[#f3f4f6]"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#2563eb] bg-[#eef4ff] px-4 py-1.5 text-xs font-semibold text-[#2563eb] transition hover:bg-[#2563eb] hover:text-white"
          >
            {showAll ? (
              <>
                <CalIcon className="h-3.5 w-3.5" aria-hidden="true" />
                Single Month View
              </>
            ) : (
              <>
                <Grid3X3 className="h-3.5 w-3.5" aria-hidden="true" />
                Show All 12 Months
              </>
            )}
          </button>
        </div>

        {/* All 12 Month Pills visible at once — no scrolling needed */}
        <div className="mt-4 grid grid-cols-4 gap-1.5 sm:grid-cols-6 lg:grid-cols-12">
          {UP_CALENDAR_2027.map((m) => {
            const active = !showAll && m.index === selectedIndex;
            return (
              <button
                key={m.shortName}
                type="button"
                onClick={() => {
                  setSelectedIndex(m.index);
                  setShowAll(false);
                }}
                className={`rounded-lg px-2 py-1.5 text-xs font-semibold transition ${
                  active
                    ? "bg-[#2563eb] text-white shadow-sm"
                    : "bg-[#f3f4f6] text-[#102a43] hover:bg-[#dbeafe] hover:text-[#2563eb]"
                }`}
              >
                {m.shortName}
              </button>
            );
          })}
        </div>

        {/* Color Legend */}
        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 border-t border-[#f3f4f6] pt-3 text-[11px] text-[#4b5563]">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-3 w-3 rounded border border-[#b9d4e8] bg-[#d9ebf7]" />
            Public holiday
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-3 w-3 rounded border border-[#cfd6db] bg-[#eceff1]" />
            Restricted holiday
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-3 w-3 rounded border border-[#bed5c2] bg-[#e0ede2]" />
            State office holiday
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-3 w-3 rounded border border-[#e3cbb0] bg-[#f6e6d4]" />
            Banks/treasuries only
          </span>
        </div>
      </div>

      {/* Rendered Month Card(s) */}
      {showAll ? (
        <div className="space-y-8">
          {UP_CALENDAR_2027.map((m) => (
            <MonthCard key={m.monthName} month={m} />
          ))}
        </div>
      ) : (
        <MonthCard month={currentMonth} />
      )}
    </div>
  );
}
