import { CalendarDays, Trash2 } from "lucide-react";
import { getCurrentSession } from "@/lib/auth/session";
import { isSupabaseConfigured } from "@/lib/env";
import { listUnifiedCalendar } from "@/features/calendar/queries";
import { deleteCalendarEventAction } from "@/features/calendar/actions";
import { CalendarEventForm } from "@/features/calendar/components/calendar-event-form";
import { SupabaseSetupBanner } from "@/components/ui/supabase-setup-banner";

export const metadata = {
  title: "Student Calendar",
};

export const dynamic = "force-dynamic";

export default async function CalendarPage() {
  const supabaseReady = isSupabaseConfigured();
  const session = await getCurrentSession();

  const { items, error } = session
    ? await listUnifiedCalendar(session.userId, session.role === "admin")
    : { items: [], error: undefined };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <header className="flex items-center gap-3">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#eef4ff] text-[#2563eb]">
          <CalendarDays className="h-5 w-5" aria-hidden="true" />
        </span>
        <div>
          <h1 className="text-xl font-semibold text-slate-900">
            Student Calendar
          </h1>
          <p className="text-xs text-slate-500">
            Unified timeline combining campus events, official holidays, and
            your personal schedule.
          </p>
        </div>
      </header>

      {!supabaseReady ? (
        <SupabaseSetupBanner moduleName="Student Calendar" />
      ) : !session ? (
        <SupabaseSetupBanner moduleName="Student Calendar" requiresAuth />
      ) : (
        <CalendarEventForm
          canCreateCampus={session.role === "admin"}
          canCreateBranch={
            session.role === "faculty" || session.role === "admin"
          }
        />
      )}

      {error ? (
        <p className="rounded-xl border border-red-200 bg-red-50 p-4 text-xs text-red-700">
          Could not load calendar: {error}
        </p>
      ) : null}

      {items.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
          No upcoming events or holidays on your calendar yet.
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          <ul className="divide-y divide-slate-200">
            {items.map((item) => (
              <li
                key={`${item.source}-${item.id}`}
                className="flex items-start justify-between gap-4 p-4"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-semibold text-slate-800">
                      {item.date}
                      {item.endDate ? ` → ${item.endDate}` : ""}
                    </span>
                    {item.timeRange ? (
                      <span className="text-xs text-slate-500">
                        {item.timeRange}
                      </span>
                    ) : null}
                    <span
                      className={`rounded-full px-2 py-0.5 text-[11px] font-medium capitalize ${
                        item.source === "holiday"
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {item.badge}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-slate-900">
                    {item.title}
                  </p>
                  {item.description ? (
                    <p className="mt-0.5 text-xs text-slate-600">
                      {item.description}
                    </p>
                  ) : null}
                </div>

                {item.canDelete ? (
                  <form action={deleteCalendarEventAction}>
                    <input type="hidden" name="id" value={item.id} />
                    <button
                      type="submit"
                      aria-label={`Delete ${item.title}`}
                      className="rounded-md p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </form>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
