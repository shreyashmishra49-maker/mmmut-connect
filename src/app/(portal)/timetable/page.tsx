import Link from "next/link";
import { Download, Trash2 } from "lucide-react";
import { getCurrentSession } from "@/lib/auth/session";
import { isSupabaseConfigured } from "@/lib/env";
import { listTimetableData } from "@/features/timetable/queries";
import { deleteTimetableSlotAction } from "@/features/timetable/actions";
import {
  DAYS_OF_WEEK,
  SLOT_TYPE_LABELS,
} from "@/features/timetable/schemas";
import { TimetableSlotForm } from "@/features/timetable/components/timetable-slot-form";
import { SupabaseSetupBanner } from "@/components/ui/supabase-setup-banner";

export const metadata = {
  title: "Class Schedule",
};

export const dynamic = "force-dynamic";

const OFFICIAL_TIMETABLES = [
  {
    title: "B.Tech Semester Timetable",
    description: "Full academic schedule for enrolled undergraduate sections.",
    href: "/resources?type=syllabus",
  },
  {
    title: "M.Tech & MBA Schedule",
    description: "Updated academic schedule for graduate professional programs.",
    href: "/resources?type=syllabus",
  },
  {
    title: "Ph.D. Coursework & Seminar Plan",
    description: "Doctoral schedule and seminar allocations for the current term.",
    href: "/resources?type=syllabus",
  },
  {
    title: "General Electives Master Schedule",
    description: "Consolidated list of open electives across departments.",
    href: "/resources?type=syllabus",
  },
] as const;

export default async function TimetablePage() {
  const supabaseReady = isSupabaseConfigured();
  const session = await getCurrentSession();
  const isAdmin = session?.role === "admin";

  const { slots, sections, subjects, error } = session
    ? await listTimetableData()
    : { slots: [], sections: [], subjects: [], error: undefined };

  const weekdays = DAYS_OF_WEEK.slice(0, 5); // Monday–Friday columns matching Wix
  const hasWeekend = slots.some((s) => s.day_of_week >= 6);
  const columns = hasWeekend ? DAYS_OF_WEEK : weekdays;

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      {/* Navy Hero Band matching Wix /timetable */}
      <section className="rounded-2xl bg-gradient-to-r from-[#001848] via-[#102a43] to-[#1a3a5c] p-6 text-white shadow-sm sm:p-8">
        <p className="text-xs font-bold tracking-widest text-[#93c5fd] uppercase">
          Branch-wise Timetable
        </p>
        <h1 className="mt-1.5 text-2xl font-bold tracking-tight sm:text-3xl">
          Class Schedule
        </h1>
        <p className="mt-1.5 max-w-2xl text-sm text-[#dbeafe]/90">
          Access the detailed weekly academic timetable for your department and
          semester.
        </p>
      </section>

      {!supabaseReady ? (
        <SupabaseSetupBanner moduleName="Class Schedule" />
      ) : !session ? (
        <SupabaseSetupBanner moduleName="Class Schedule" requiresAuth />
      ) : null}

      {isAdmin ? (
        <TimetableSlotForm sections={sections} subjects={subjects} />
      ) : null}

      {error ? (
        <p className="rounded-xl border border-red-200 bg-red-50 p-4 text-xs text-red-700">
          Could not load timetable: {error}
        </p>
      ) : null}

      {/* Exact 5-Column Weekday Layout (Monday–Friday) */}
      <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        {columns.map((day) => {
          const daySlots = slots.filter((s) => s.day_of_week === day.value);
          return (
            <div
              key={day.value}
              className="flex flex-col overflow-hidden rounded-2xl border border-[#c3cad0]/80 bg-white shadow-sm"
            >
              <div className="bg-[#102a43] px-4 py-3 text-center">
                <h2 className="text-sm font-bold text-white">{day.label}</h2>
              </div>
              <div className="flex-1 space-y-2.5 p-3">
                {daySlots.length === 0 ? (
                  <p className="py-6 text-center text-xs text-[#647585]">
                    No classes scheduled
                  </p>
                ) : (
                  daySlots.map((slot) => (
                    <div
                      key={slot.id}
                      className="rounded-xl border border-[#dbeafe] bg-[#eef4ff]/60 p-3"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p className="font-mono text-[10px] font-bold text-[#2563eb]">
                          {slot.start_time.slice(0, 5)} –{" "}
                          {slot.end_time.slice(0, 5)}
                        </p>
                        {isAdmin ? (
                          <form action={deleteTimetableSlotAction}>
                            <input type="hidden" name="id" value={slot.id} />
                            <button
                              type="submit"
                              aria-label={`Delete ${slot.subjectLabel}`}
                              className="text-[#647585] hover:text-red-600"
                            >
                              <Trash2 className="h-3 w-3" aria-hidden="true" />
                            </button>
                          </form>
                        ) : null}
                      </div>
                      <p className="mt-1 text-xs font-bold text-[#102a43]">
                        {slot.subjectLabel}
                      </p>
                      <p className="mt-0.5 text-[11px] text-[#647585]">
                        {SLOT_TYPE_LABELS[slot.slot_type]}
                        {slot.room ? ` · Room: ${slot.room}` : ""}
                      </p>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </section>

      {/* Official Timetables 4-Card Strip matching Wix /timetable */}
      <section className="space-y-3">
        <h2 className="text-base font-bold text-[#102a43]">
          Official Timetables
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {OFFICIAL_TIMETABLES.map((item) => (
            <article
              key={item.title}
              className="flex flex-col rounded-2xl border border-[#c3cad0]/80 bg-white p-5 shadow-sm"
            >
              <h3 className="text-sm font-bold text-[#102a43]">{item.title}</h3>
              <p className="mt-1.5 flex-1 text-xs leading-relaxed text-[#647585]">
                {item.description}
              </p>
              <Link
                href={item.href}
                className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#2563eb] px-3 py-1.5 text-xs font-semibold text-[#2563eb] transition hover:bg-[#2563eb] hover:text-white"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                Download
              </Link>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
