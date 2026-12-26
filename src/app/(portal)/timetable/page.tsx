import { Clock, Trash2 } from "lucide-react";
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
  title: "Branch-wise Timetable",
};

export const dynamic = "force-dynamic";

export default async function TimetablePage() {
  const supabaseReady = isSupabaseConfigured();
  const session = await getCurrentSession();
  const isAdmin = session?.role === "admin";

  const { slots, sections, subjects, error } = session
    ? await listTimetableData()
    : { slots: [], sections: [], subjects: [], error: undefined };

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <header className="flex items-center gap-3">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-slate-900 text-white">
          <Clock className="h-5 w-5" aria-hidden="true" />
        </span>
        <div>
          <h1 className="text-xl font-semibold text-slate-900">
            Branch-wise Timetable
          </h1>
          <p className="text-xs text-slate-500">
            Weekly schedule scoped to your enrolled section, assigned classes,
            or admin view.
          </p>
        </div>
      </header>

      {!supabaseReady ? (
        <SupabaseSetupBanner moduleName="Branch-wise Timetable" />
      ) : !session ? (
        <SupabaseSetupBanner moduleName="Branch-wise Timetable" requiresAuth />
      ) : null}

      {isAdmin ? (
        <TimetableSlotForm sections={sections} subjects={subjects} />
      ) : null}

      {error ? (
        <p className="rounded-xl border border-red-200 bg-red-50 p-4 text-xs text-red-700">
          Could not load timetable: {error}
        </p>
      ) : null}

      {slots.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
          No timetable slots available for your profile yet.
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {DAYS_OF_WEEK.map((day) => {
            const daySlots = slots.filter((s) => s.day_of_week === day.value);
            if (daySlots.length === 0) return null;

            return (
              <section
                key={day.value}
                className="rounded-xl border border-slate-200 bg-white p-4"
              >
                <h2 className="text-sm font-semibold text-slate-900">
                  {day.label}
                </h2>
                <ul className="mt-3 space-y-2.5">
                  {daySlots.map((slot) => (
                    <li
                      key={slot.id}
                      className="flex items-start justify-between gap-3 rounded-lg border border-slate-100 bg-slate-50 p-3"
                    >
                      <div>
                        <p className="font-mono text-[11px] font-semibold text-slate-700">
                          {slot.start_time.slice(0, 5)} –{" "}
                          {slot.end_time.slice(0, 5)}
                        </p>
                        <p className="mt-0.5 text-sm font-medium text-slate-900">
                          {slot.subjectLabel}
                        </p>
                        <p className="mt-0.5 text-xs text-slate-500">
                          {SLOT_TYPE_LABELS[slot.slot_type]} ·{" "}
                          {slot.sectionLabel}
                          {slot.room ? ` · Room ${slot.room}` : ""}
                        </p>
                      </div>

                      {isAdmin ? (
                        <form action={deleteTimetableSlotAction}>
                          <input type="hidden" name="id" value={slot.id} />
                          <button
                            type="submit"
                            aria-label={`Delete ${slot.subjectLabel}`}
                            className="rounded-md p-1 text-slate-400 hover:bg-red-50 hover:text-red-600"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </form>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
