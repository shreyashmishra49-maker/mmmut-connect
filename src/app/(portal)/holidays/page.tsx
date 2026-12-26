import { Sun, Trash2 } from "lucide-react";
import { getCurrentSession } from "@/lib/auth/session";
import { listHolidays } from "@/features/holidays/queries";
import { deleteHolidayAction } from "@/features/holidays/actions";
import { HOLIDAY_CATEGORY_LABELS } from "@/features/holidays/schemas";
import { HolidayForm } from "@/features/holidays/components/holiday-form";
import {
  UP_CALENDAR_2027,
  UP_CALENDAR_2027_FOOTNOTE,
  UP_CALENDAR_2027_SOURCE,
} from "@/features/calendar/up-calendar-2027";

export const metadata = {
  title: "Holidays",
};

export const dynamic = "force-dynamic";

export default async function HolidaysPage() {
  const session = await getCurrentSession();
  const isAdmin = session?.role === "admin";

  const { items, error } = session
    ? await listHolidays()
    : { items: [], error: undefined };

  return (
    <div className="mx-auto max-w-5xl space-y-10 px-6 py-12 sm:px-10">
      <header className="text-center">
        <span className="mx-auto inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#eef4ff] text-[#2563eb]">
          <Sun className="h-5 w-5" aria-hidden="true" />
        </span>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-[#102a43] sm:text-5xl">
          Holidays 2027
        </h1>
        <p className="mx-auto mt-2 max-w-2xl text-sm text-[#4b5563]">
          Official Uttar Pradesh 2027 holiday list organized month by month,
          plus any additional university-specific holidays managed by admins.
        </p>
      </header>

      {isAdmin ? <HolidayForm /> : null}

      {/* Official Month-by-Month List from attached UP 2027 PDF */}
      <section className="space-y-5">
        <div className="grid gap-5 md:grid-cols-2">
          {UP_CALENDAR_2027.map((month) => (
            <article
              key={month.monthName}
              className="rounded-2xl border border-[#e5e7eb] bg-[#fdfcf8] p-5 shadow-sm"
            >
              <div className="flex items-center justify-between border-b border-[#e2e2dd] pb-2.5">
                <h2 className="text-base font-bold text-[#a85842]">
                  {month.monthName} {month.year}
                </h2>
                <span className="font-mono text-[11px] text-[#2c5e68]">
                  {month.pageLabel}
                </span>
              </div>
              <ul className="mt-3 space-y-2 text-xs">
                {month.holidays.map((h) => (
                  <li
                    key={`${month.index}-${h.day}-${h.name}`}
                    className="flex items-baseline justify-between gap-3"
                  >
                    <span>
                      <span className="font-mono font-bold text-[#1f2937]">
                        {String(h.day).padStart(2, "0")}
                      </span>{" "}
                      <span className="font-medium text-[#1f2937]">
                        {h.name}
                      </span>
                    </span>
                    <span className="shrink-0 text-[10px] text-[#6b7280]">
                      {h.label}
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <p className="text-[11px] text-[#6b7280]">
          {UP_CALENDAR_2027_FOOTNOTE} {UP_CALENDAR_2027_SOURCE}
        </p>
      </section>

      {/* Admin-managed custom holidays from Supabase */}
      {error ? (
        <p className="rounded-xl border border-red-200 bg-red-50 p-4 text-xs text-red-700">
          Could not load custom university holidays: {error}
        </p>
      ) : null}

      {items.length > 0 ? (
        <section className="space-y-3 border-t border-[#e5e7eb] pt-8">
          <h2 className="text-lg font-bold text-[#102a43]">
            Additional University Holidays
          </h2>
          <div className="overflow-hidden rounded-xl border border-[#e5e7eb] bg-white">
            <ul className="divide-y divide-[#e5e7eb]">
              {items.map((holiday) => (
                <li
                  key={holiday.id}
                  className="flex items-start justify-between gap-4 p-4"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-semibold text-[#102a43]">
                        {holiday.holiday_date}
                        {holiday.end_date ? ` → ${holiday.end_date}` : ""}
                      </span>
                      <span className="rounded-full bg-[#eef4ff] px-2 py-0.5 text-[11px] font-medium text-[#2563eb]">
                        {HOLIDAY_CATEGORY_LABELS[holiday.category]}
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-medium text-[#102a43]">
                      {holiday.title}
                    </p>
                    {holiday.description ? (
                      <p className="mt-0.5 text-xs text-[#647585]">
                        {holiday.description}
                      </p>
                    ) : null}
                  </div>

                  {isAdmin ? (
                    <form action={deleteHolidayAction}>
                      <input type="hidden" name="id" value={holiday.id} />
                      <button
                        type="submit"
                        aria-label={`Delete ${holiday.title}`}
                        className="rounded-md p-1.5 text-[#647585] hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </form>
                  ) : null}
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}
    </div>
  );
}
