import { CalendarDays, Trash2 } from "lucide-react";
import { getCurrentSession } from "@/lib/auth/session";
import { isSupabaseConfigured } from "@/lib/env";
import { listUnifiedCalendar } from "@/features/calendar/queries";
import { deleteCalendarEventAction } from "@/features/calendar/actions";
import { CalendarEventForm } from "@/features/calendar/components/calendar-event-form";
import { UpCalendarView } from "@/features/calendar/components/up-calendar-view";
import { SupabaseSetupBanner } from "@/components/ui/supabase-setup-banner";
import { FeatureBanner } from "@/components/layout/feature-banner";

export const metadata = {
  title: "Academic Calendar",
};

export const dynamic = "force-dynamic";

export default async function CalendarPage() {
  const supabaseReady = isSupabaseConfigured();
  const session = await getCurrentSession();

  const { items, error } = session
    ? await listUnifiedCalendar(session.userId, session.role === "admin")
    : { items: [], error: undefined };

  return (
    <div className="mx-auto max-w-5xl space-y-10 px-6 py-10 sm:px-10">
      <FeatureBanner
        imageSrc="/wix/res-calendar.jpg"
        imageAlt="Academic Calendar and Planning"
        eyebrow="Schedule"
        icon={<CalendarDays className="h-5 w-5" aria-hidden="true" />}
        title="Academic Calendar"
        description="Month-by-month Uttar Pradesh 2027 holiday calendar alongside your personalized campus and personal event schedule."
      />

      {/* Official Month-by-Month 2027 UP Calendar from attached PDF */}
      <div className="rounded-[24px] border border-white/80 bg-white/88 p-5 shadow-md backdrop-blur-md sm:p-8">
        <UpCalendarView />
      </div>

      {/* Personal & Campus Events (Supabase-backed) */}
      <section className="space-y-5 rounded-[24px] border border-white/80 bg-white/88 p-6 shadow-md backdrop-blur-md sm:p-8">
        <div>
          <h2 className="text-2xl font-bold text-[#102a43]">
            Personal &amp; Campus Events
          </h2>
          <p className="mt-1 text-xs text-[#647585]">
            Add personal reminders, branch events, or campus-wide academic dates.
          </p>
        </div>

        {!supabaseReady ? (
          <SupabaseSetupBanner moduleName="Personal Calendar Events" />
        ) : !session ? (
          <SupabaseSetupBanner moduleName="Personal Calendar Events" requiresAuth />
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
            Could not load calendar events: {error}
          </p>
        ) : null}

        {items.length === 0 ? (
          <div className="rounded-xl border border-dashed border-[#c3cad0] bg-[#f8fafc] p-8 text-center text-sm text-[#647585]">
            No custom campus or personal events added yet.
          </div>
        ) : (
          <div className="overflow-hidden rounded-xl border border-[#e5e7eb] bg-white">
            <ul className="divide-y divide-[#e5e7eb]">
              {items.map((item) => (
                <li
                  key={`${item.source}-${item.id}`}
                  className="flex items-start justify-between gap-4 p-4"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-semibold text-[#102a43]">
                        {item.date}
                        {item.endDate ? ` → ${item.endDate}` : ""}
                      </span>
                      {item.timeRange ? (
                        <span className="text-xs text-[#647585]">
                          {item.timeRange}
                        </span>
                      ) : null}
                      <span
                        className={`rounded-full px-2 py-0.5 text-[11px] font-medium capitalize ${
                          item.source === "holiday"
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-[#eef4ff] text-[#2563eb]"
                        }`}
                      >
                        {item.badge}
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-medium text-[#102a43]">
                      {item.title}
                    </p>
                    {item.description ? (
                      <p className="mt-0.5 text-xs text-[#647585]">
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
        )}
      </section>
    </div>
  );
}
