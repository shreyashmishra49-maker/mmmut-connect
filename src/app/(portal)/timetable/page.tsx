import Link from "next/link";
import { Trash2 } from "lucide-react";
import { getCurrentSession } from "@/lib/auth/session";
import { listTimetableData } from "@/features/timetable/queries";
import { deleteTimetableSlotAction } from "@/features/timetable/actions";
import { DAYS_OF_WEEK } from "@/features/timetable/schemas";
import { TimetableSlotForm } from "@/features/timetable/components/timetable-slot-form";

export const metadata = {
  title: "Class Schedule",
};

export const dynamic = "force-dynamic";

const OFFICIAL_TIMETABLES = [
  {
    icon: "/wix/tt-1.jpg",
    title: "B.Tech Semester Timetable",
    description: "Full academic schedule for enrolled undergraduate sessions.",
    href: "/resources?type=syllabus",
  },
  {
    icon: "/wix/tt-2.jpg",
    title: "M.Tech & MBA Academic Calendar",
    description: "Updated schedule for graduate professional programs.",
    href: "/resources?type=syllabus",
  },
  {
    icon: "/wix/tt-3.jpg",
    title: "Ph.D. Coursework & Seminar Plan",
    description: "Detailed doctoral schedule for the current semester.",
    href: "/resources?type=syllabus",
  },
  {
    icon: "/wix/tt-4.jpg",
    title: "General Electives Master Schedule",
    description: "Consolidated list of open electives across departments.",
    href: "/resources?type=syllabus",
  },
] as const;

export default async function TimetablePage() {
  const session = await getCurrentSession();
  const isAdmin = session?.role === "admin";

  const { slots, sections, subjects, error } = session
    ? await listTimetableData()
    : { slots: [], sections: [], subjects: [], error: undefined };

  const weekdays = DAYS_OF_WEEK.slice(0, 5);

  return (
    <div className="bg-white">
      {/* Centered Class Schedule Heading matching Wix timetable.png */}
      <section className="mx-auto max-w-[1360px] px-6 pt-16 pb-10 text-center sm:px-10">
        <h1 className="text-4xl font-bold tracking-tight text-[#102a43] sm:text-5xl">
          Class Schedule
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-sm text-[#4b5563]">
          Access the detailed weekly academic timetable for your department and
          semester.
        </p>
      </section>

      {isAdmin ? (
        <section className="mx-auto max-w-[1360px] px-6 pb-8 sm:px-10">
          <TimetableSlotForm sections={sections} subjects={subjects} />
        </section>
      ) : null}

      {error ? (
        <div className="mx-auto max-w-[1360px] px-6 pb-6 sm:px-10">
          <p className="rounded-xl border border-red-200 bg-red-50 p-4 text-xs text-red-700">
            Could not load timetable: {error}
          </p>
        </div>
      ) : null}

      {/* Exact Borderless 5-Column Weekday Grid matching Wix timetable.png */}
      <section className="mx-auto max-w-[1360px] px-6 pb-20 sm:px-10">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          {weekdays.map((day) => {
            const daySlots = slots.filter((s) => s.day_of_week === day.value);
            return (
              <div key={day.value}>
                <h2 className="text-xs font-bold tracking-[0.12em] text-[#2563eb] uppercase">
                  {day.label}
                </h2>
                <div className="mt-6 space-y-7">
                  {daySlots.length === 0 ? (
                    <div className="border-t border-[#e5e7eb] pt-4 text-xs text-[#9ca3af]">
                      {session ? "No classes scheduled" : "Sign in to load schedule"}
                    </div>
                  ) : (
                    daySlots.map((slot) => (
                      <div key={slot.id} className="space-y-1">
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-[11px] font-medium text-[#647585]">
                            {slot.start_time.slice(0, 5)} –{" "}
                            {slot.end_time.slice(0, 5)}
                          </p>
                          {isAdmin ? (
                            <form action={deleteTimetableSlotAction}>
                              <input type="hidden" name="id" value={slot.id} />
                              <button
                                type="submit"
                                aria-label={`Delete ${slot.subjectLabel}`}
                                className="text-[#9ca3af] hover:text-red-600"
                              >
                                <Trash2 className="h-3 w-3" aria-hidden="true" />
                              </button>
                            </form>
                          ) : null}
                        </div>
                        <p className="text-sm font-bold text-[#102a43]">
                          {slot.subjectLabel}
                        </p>
                        <p className="text-xs text-[#647585]">
                          Room: {slot.room || "TBA"}
                        </p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Exact Official Timetables Gray Band matching Wix timetable.png */}
      <section className="bg-[#f3f4f6] py-16">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10">
          <h2 className="text-3xl font-bold tracking-tight text-[#102a43] sm:text-4xl">
            Official Timetables
          </h2>

          <div className="mt-8 space-y-4">
            {OFFICIAL_TIMETABLES.map((item) => (
              <article
                key={item.title}
                className="flex flex-wrap items-center justify-between gap-6 rounded-2xl border border-[#c3cad0]/70 bg-white px-6 py-5 shadow-sm"
              >
                <div className="flex items-center gap-5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.icon}
                    alt={item.title}
                    className="h-12 w-12 shrink-0 rounded-lg object-cover"
                  />
                  <div>
                    <h3 className="text-sm font-bold text-[#102a43]">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#647585]">
                      {item.description}
                    </p>
                  </div>
                </div>

                <Link
                  href={item.href}
                  className="rounded-full border border-[#2563eb] px-6 py-2 text-xs font-medium text-[#2563eb] transition hover:bg-[#2563eb] hover:text-white"
                >
                  Download
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
